#!/usr/bin/env python3
"""Upload, enable, and SHA-256 verify com.vahedi.theme-studio on Mattermost."""

from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path
import sys
from urllib.error import HTTPError
from urllib.request import Request, build_opener
import uuid

PROJECT_ROOT = Path(__file__).resolve().parent.parent
MANIFEST_PATH = PROJECT_ROOT / "plugin.json"
MANIFEST = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
PLUGIN_ID = MANIFEST["id"]
PLUGIN_VERSION = MANIFEST["version"]
LOCAL_JS = PROJECT_ROOT / "webapp" / "dist" / "main.js"
DEFAULT_BUNDLE = PROJECT_ROOT / "dist" / f"{PLUGIN_ID}-{PLUGIN_VERSION}.tar.gz"

sys.path.insert(0, str(Path.home() / ".agents" / "skills" / "mattermost-api" / "scripts"))
from mattermost_api import NoRedirects, client_from_environment  # noqa: E402


def encode_multipart(field_name: str, filename: str, content: bytes, *, force: bool = True) -> tuple[bytes, str]:
    boundary = f"----mm-theme-studio-{uuid.uuid4().hex}"
    parts = [
        (
            f"--{boundary}\r\n"
            f'Content-Disposition: form-data; name="{field_name}"; filename="{filename}"\r\n'
            f"Content-Type: application/gzip\r\n\r\n"
        ).encode("utf-8")
        + content
        + b"\r\n"
    ]
    if force:
        parts.append(
            (
                f"--{boundary}\r\n"
                f'Content-Disposition: form-data; name="force"\r\n\r\n'
                f"true\r\n"
            ).encode("utf-8")
        )
    parts.append(f"--{boundary}--\r\n".encode("utf-8"))
    return b"".join(parts), f"multipart/form-data; boundary={boundary}"


def api_get_raw(base: str, pat: str, path: str, *, timeout: int = 30) -> bytes:
    req = Request(
        f"{base}{path}",
        headers={
            "Accept": "*/*",
            "Authorization": f"Bearer {pat}",
        },
    )
    with build_opener(NoRedirects()).open(req, timeout=timeout) as resp:
        return resp.read()


def upload_and_verify(bundle_path: Path, *, dry_run: bool = False) -> dict:
    if not bundle_path.is_file():
        raise FileNotFoundError(f"Plugin bundle not found: {bundle_path}")
    if not LOCAL_JS.is_file():
        raise FileNotFoundError(f"Local webapp bundle not found: {LOCAL_JS}")

    base, pat, me = client_from_environment()
    if "system_admin" not in str(me.get("roles") or "").split():
        raise RuntimeError("system_admin role is required to upload Mattermost plugins")

    local_sha256 = hashlib.sha256(LOCAL_JS.read_bytes()).hexdigest()
    size = bundle_path.stat().st_size
    if dry_run:
        return {
            "status": "dry_run_ok",
            "server": base,
            "user": me["username"],
            "plugin_id": PLUGIN_ID,
            "version": PLUGIN_VERSION,
            "bundle": str(bundle_path),
            "bundle_bytes": size,
            "local_js_sha256": local_sha256,
        }

    payload, content_type = encode_multipart("plugin", bundle_path.name, bundle_path.read_bytes(), force=True)
    req = Request(
        f"{base}/api/v4/plugins?force=true",
        data=payload,
        method="POST",
        headers={
            "Accept": "application/json",
            "Authorization": f"Bearer {pat}",
            "Content-Type": content_type,
        },
    )
    try:
        with build_opener(NoRedirects()).open(req, timeout=60) as resp:
            uploaded = json.loads(resp.read().decode("utf-8"))
    except HTTPError as exc:
        raise RuntimeError(f"Plugin upload failed: HTTP {exc.code}") from None

    enable_req = Request(
        f"{base}/api/v4/plugins/{PLUGIN_ID}/enable",
        data=b"",
        method="POST",
        headers={
            "Accept": "application/json",
            "Authorization": f"Bearer {pat}",
        },
    )
    try:
        with build_opener(NoRedirects()).open(enable_req, timeout=30):
            pass
    except HTTPError as exc:
        raise RuntimeError(f"Plugin enable failed: HTTP {exc.code}") from None

    statuses = json.loads(api_get_raw(base, pat, "/api/v4/plugins/statuses").decode("utf-8"))
    status_row = next((s for s in statuses if s.get("plugin_id") == PLUGIN_ID), None)

    webapp_plugins = json.loads(api_get_raw(base, pat, "/api/v4/plugins/webapp").decode("utf-8"))
    webapp_row = next((p for p in webapp_plugins if p.get("id") == PLUGIN_ID), None)

    remote_sha256 = None
    remote_bundle_url = None
    if webapp_row:
        bp = str(webapp_row.get("webapp", {}).get("bundle_path") or "")
        if bp.startswith("/static/") and not bp.startswith("/static/plugins/"):
            bp = bp.replace("/static/", "/static/plugins/", 1)
        if bp:
            remote_bundle_url = f"{base}{bp}"
            remote_bytes = api_get_raw(base, pat, bp)
            remote_sha256 = hashlib.sha256(remote_bytes).hexdigest()

    sha_match = remote_sha256 == local_sha256
    return {
        "status": "enabled_verified" if status_row and status_row.get("state") == 2 and sha_match else "verification_mismatch",
        "server": base,
        "plugin_id": PLUGIN_ID,
        "uploaded": uploaded,
        "plugin_status": status_row,
        "webapp_version": webapp_row.get("version") if webapp_row else None,
        "remote_bundle_url": remote_bundle_url,
        "local_js_sha256": local_sha256,
        "remote_js_sha256": remote_sha256,
        "sha256_match": sha_match,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--bundle", type=Path, default=DEFAULT_BUNDLE)
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()
    result = upload_and_verify(args.bundle, dry_run=args.dry_run)
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return 0 if result["status"] in ("dry_run_ok", "enabled_verified") else 1


if __name__ == "__main__":
    raise SystemExit(main())
