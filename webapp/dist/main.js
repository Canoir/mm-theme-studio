(() => {
"use strict";
const __MMTS_THEME_CSS__ = "/* --- base-shell.css --- */\n/* com.vahedi.theme-studio: Shared full-shell Mattermost 12.1.1 mappings.\n   Every rule is strictly gated under html[data-mm-theme] so default stays untouched. */\n\nhtml[data-mm-theme],\nhtml[data-mm-theme] body {\n  --center-channel-bg: var(--mmts-canvas) !important;\n  --center-channel-bg-rgb: var(--mmts-canvas-rgb) !important;\n  --center-channel-color: var(--mmts-text) !important;\n  --center-channel-color-rgb: var(--mmts-text-rgb) !important;\n  --center-channel-color-04: rgba(var(--mmts-text-rgb), 0.04) !important;\n  --center-channel-color-08: rgba(var(--mmts-text-rgb), 0.08) !important;\n  --center-channel-color-16: rgba(var(--mmts-text-rgb), 0.16) !important;\n  --center-channel-color-24: rgba(var(--mmts-text-rgb), 0.24) !important;\n  --center-channel-color-32: rgba(var(--mmts-text-rgb), 0.32) !important;\n  --center-channel-color-40: rgba(var(--mmts-text-rgb), 0.4) !important;\n  --center-channel-color-56: rgba(var(--mmts-text-rgb), 0.56) !important;\n  --center-channel-color-64: rgba(var(--mmts-text-rgb), 0.64) !important;\n  --center-channel-color-72: rgba(var(--mmts-text-rgb), 0.72) !important;\n  --center-channel-color-75: rgba(var(--mmts-text-rgb), 0.75) !important;\n  --center-channel-text: var(--mmts-text) !important;\n  --center-channel-text-rgb: var(--mmts-text-rgb) !important;\n\n  --sidebar-bg: var(--mmts-sidebar) !important;\n  --sidebar-bg-rgb: var(--mmts-sidebar-rgb) !important;\n  --sidebar-header-bg: var(--mmts-sidebar-header) !important;\n  --sidebar-header-bg-rgb: var(--mmts-sidebar-header-rgb) !important;\n  --sidebar-header-text-color: var(--mmts-sidebar-text) !important;\n  --sidebar-header-text-color-rgb: var(--mmts-sidebar-text-rgb) !important;\n  --sidebar-team-background: var(--mmts-team-bg) !important;\n  --sidebar-team-background-rgb: var(--mmts-team-bg-rgb) !important;\n  --sidebar-teambar-bg: var(--mmts-team-bg) !important;\n  --sidebar-teambar-bg-rgb: var(--mmts-team-bg-rgb) !important;\n  --sidebar-text: var(--mmts-sidebar-text) !important;\n  --sidebar-text-rgb: var(--mmts-sidebar-text-rgb) !important;\n  --sidebar-text-08: rgba(var(--mmts-sidebar-text-rgb), 0.08) !important;\n  --sidebar-text-active-border: var(--mmts-sidebar-active-border) !important;\n  --sidebar-text-active-border-rgb: var(--mmts-sidebar-active-border-rgb) !important;\n  --sidebar-text-active-color: var(--mmts-sidebar-active-text) !important;\n  --sidebar-text-active-color-rgb: var(--mmts-sidebar-active-text-rgb) !important;\n  --sidebar-text-hover-bg: var(--mmts-sidebar-hover) !important;\n  --sidebar-text-hover-bg-rgb: var(--mmts-sidebar-hover-rgb) !important;\n  --sidebar-unread-text: var(--mmts-sidebar-unread) !important;\n  --sidebar-unread-text-rgb: var(--mmts-sidebar-unread-rgb) !important;\n\n  --global-header-background: var(--mmts-header-bg) !important;\n  --global-header-background-rgb: var(--mmts-header-bg-rgb) !important;\n  --global-header-text: var(--mmts-header-text) !important;\n  --global-header-text-rgb: var(--mmts-header-text-rgb) !important;\n\n  --button-bg: var(--mmts-button-bg) !important;\n  --button-bg-rgb: var(--mmts-button-bg-rgb) !important;\n  --button-bg-08: rgba(var(--mmts-button-bg-rgb), 0.08) !important;\n  --button-bg-8: rgba(var(--mmts-button-bg-rgb), 0.08) !important;\n  --button-bg-hover: var(--mmts-button-hover) !important;\n  --button-color: var(--mmts-button-text) !important;\n  --button-color-rgb: var(--mmts-button-text-rgb) !important;\n  --button-fg: var(--mmts-button-text) !important;\n\n  --link-color: var(--mmts-link) !important;\n  --link-color-rgb: var(--mmts-link-rgb) !important;\n  --mention-bg: var(--mmts-unread-bg) !important;\n  --mention-bg-rgb: var(--mmts-unread-bg-rgb) !important;\n  --mention-color: var(--mmts-unread-text) !important;\n  --mention-color-rgb: var(--mmts-unread-text-rgb) !important;\n  --mention-highlight-bg: var(--mmts-mention-hl-bg) !important;\n  --mention-highlight-link: var(--mmts-link) !important;\n  --new-message-separator: var(--mmts-new-msg) !important;\n  --new-message-separator-rgb: var(--mmts-new-msg-rgb) !important;\n\n  --online-indicator: var(--mmts-online) !important;\n  --away-indicator: var(--mmts-away) !important;\n  --dnd-indicator: var(--mmts-dnd) !important;\n  --error-text: var(--mmts-error) !important;\n  --error-text-color: var(--mmts-error) !important;\n\n  --sys-center-channel-bg: var(--mmts-canvas) !important;\n  --sys-center-channel-bg-rgb: var(--mmts-canvas-rgb) !important;\n  --sys-center-channel-color: var(--mmts-text) !important;\n  --sys-center-channel-color-rgb: var(--mmts-text-rgb) !important;\n  --sys-center-channel-text: var(--mmts-text) !important;\n  --sys-sidebar-bg: var(--mmts-sidebar) !important;\n  --sys-sidebar-bg-rgb: var(--mmts-sidebar-rgb) !important;\n  --sys-sidebar-text: var(--mmts-sidebar-text) !important;\n  --sys-sidebar-text-rgb: var(--mmts-sidebar-text-rgb) !important;\n  --sys-sidebar-text-60: rgba(var(--mmts-sidebar-text-rgb), 0.72) !important;\n  --sys-sidebar-text-80: rgba(var(--mmts-sidebar-text-rgb), 0.85) !important;\n  --sys-sidebar-unread-text: var(--mmts-sidebar-unread) !important;\n  --sys-sidebar-text-active-border: var(--mmts-sidebar-active-border) !important;\n  --sys-sidebar-text-active-color: var(--mmts-sidebar-active-text) !important;\n  --sys-button-bg: var(--mmts-button-bg) !important;\n  --sys-button-color: var(--mmts-button-text) !important;\n  --sys-link-color: var(--mmts-link) !important;\n  --sys-mention-bg: var(--mmts-unread-bg) !important;\n  --sys-mention-color: var(--mmts-unread-text) !important;\n  --sys-new-message-separator: var(--mmts-new-msg) !important;\n}\n\n/* Explicit opaque background on #app-content keeps ir.quera.mattermost-chat-ui polarity in sync */\nhtml[data-mm-theme] body,\nhtml[data-mm-theme] #root,\nhtml[data-mm-theme] #app-content,\nhtml[data-mm-theme] .inner-wrap,\nhtml[data-mm-theme] .channel__wrap,\nhtml[data-mm-theme] #channel_view,\nhtml[data-mm-theme] .channel-view {\n  background-color: var(--mmts-canvas) !important;\n  color: var(--mmts-text) !important;\n  font-family: VazirmatnNL, \"Open Sans\", system-ui, -apple-system, sans-serif;\n}\n\nhtml[data-mm-theme] h1,\nhtml[data-mm-theme] h2,\nhtml[data-mm-theme] h3 {\n  font-family: VazirmatnNL, Metropolis, \"Open Sans\", system-ui, sans-serif;\n}\n\nhtml[data-mm-theme] ::selection {\n  background: var(--mmts-selection-bg);\n  color: var(--mmts-selection-text);\n}\n\nhtml[data-mm-theme] :focus-visible {\n  outline: 2px solid var(--mmts-focus-ring) !important;\n  outline-offset: 2px;\n}\n\n/* Global Header */\nhtml[data-mm-theme] #global-header,\nhtml[data-mm-theme] .global-header {\n  background: var(--mmts-header-bg) !important;\n  color: var(--mmts-header-text) !important;\n  border-bottom: 1px solid var(--mmts-header-border) !important;\n}\n\nhtml[data-mm-theme] #global-header a,\nhtml[data-mm-theme] #global-header button,\nhtml[data-mm-theme] #global-header .header-icon {\n  color: var(--mmts-header-text);\n}\n\nhtml[data-mm-theme] #global-header .search-bar__container,\nhtml[data-mm-theme] #global-header input[type=\"search\"],\nhtml[data-mm-theme] #global-header input[type=\"text\"] {\n  background: var(--mmts-header-input-bg) !important;\n  color: var(--mmts-header-text) !important;\n  border: 1px solid var(--mmts-header-input-border) !important;\n}\n\n/* Team Sidebar */\nhtml[data-mm-theme] .team-sidebar {\n  background: var(--mmts-team-bg) !important;\n  border-inline-end: 1px solid var(--mmts-sidebar-divider) !important;\n}\n\nhtml[data-mm-theme] .team-sidebar .team-btn__initials,\nhtml[data-mm-theme] .team-sidebar .team-container .team-btn {\n  background: var(--mmts-team-tile-bg) !important;\n  color: var(--mmts-sidebar-text) !important;\n  border: 1px solid var(--mmts-sidebar-divider) !important;\n}\n\nhtml[data-mm-theme] .team-sidebar .active .team-btn,\nhtml[data-mm-theme] .team-sidebar .team-container.active .team-btn {\n  border-color: var(--mmts-sidebar-active-border) !important;\n  box-shadow: 0 0 0 2px var(--mmts-sidebar-active-border) !important;\n}\n\n/* Left Channel Sidebar */\nhtml[data-mm-theme] #SidebarContainer,\nhtml[data-mm-theme] #sidebar-left,\nhtml[data-mm-theme] .SidebarContainer {\n  background: var(--mmts-sidebar) !important;\n  color: var(--mmts-sidebar-text) !important;\n  border-inline-end: 1px solid var(--mmts-sidebar-divider) !important;\n}\n\nhtml[data-mm-theme] #SidebarContainer .SidebarHeader,\nhtml[data-mm-theme] #SidebarContainer .team__header {\n  background: var(--mmts-sidebar-header) !important;\n  color: var(--mmts-sidebar-text) !important;\n  border-bottom: 1px solid var(--mmts-sidebar-divider) !important;\n}\n\nhtml[data-mm-theme] #SidebarContainer .SidebarChannelGroupHeader {\n  color: var(--mmts-sidebar-muted) !important;\n}\n\nhtml[data-mm-theme] #SidebarContainer .SidebarChannel a,\nhtml[data-mm-theme] #SidebarContainer .SidebarChannel .SidebarLink {\n  color: var(--mmts-sidebar-muted) !important;\n  border-inline-start: 3px solid transparent;\n  border-radius: 0 6px 6px 0;\n  transition: background-color 140ms ease, color 140ms ease;\n}\n\nhtml[data-mm-theme] #SidebarContainer .SidebarChannel:hover a,\nhtml[data-mm-theme] #SidebarContainer .SidebarChannel:hover .SidebarLink {\n  background: var(--mmts-sidebar-hover) !important;\n  color: var(--mmts-sidebar-text) !important;\n}\n\nhtml[data-mm-theme] #SidebarContainer .SidebarChannel.active a,\nhtml[data-mm-theme] #SidebarContainer .SidebarChannel.active .SidebarLink {\n  background: var(--mmts-sidebar-active-bg) !important;\n  color: var(--mmts-sidebar-active-text) !important;\n  border-inline-start-color: var(--mmts-sidebar-active-border) !important;\n  font-weight: 700 !important;\n}\n\nhtml[data-mm-theme] #SidebarContainer .SidebarChannel.unread a,\nhtml[data-mm-theme] #SidebarContainer .SidebarChannel.unread .SidebarLink {\n  color: var(--mmts-sidebar-unread) !important;\n  font-weight: 700 !important;\n}\n\nhtml[data-mm-theme] #SidebarContainer .badge:not(.urgent),\nhtml[data-mm-theme] .team-sidebar .badge:not(.urgent),\nhtml[data-mm-theme] .unread-title .badge:not(.urgent) {\n  display: inline-flex !important;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  width: auto !important;\n  min-width: 22px;\n  height: auto !important;\n  min-height: 20px;\n  padding: 2px 8px !important;\n  border-radius: 999px !important;\n  line-height: 1.2 !important;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n  box-sizing: border-box;\n  overflow: visible !important;\n  background: var(--mmts-unread-bg) !important;\n  color: var(--mmts-unread-text) !important;\n}\n\nhtml[data-mm-theme] #SidebarContainer .badge.urgent,\nhtml[data-mm-theme] .team-sidebar .badge.urgent {\n  display: inline-flex !important;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  width: auto !important;\n  min-width: 22px;\n  height: auto !important;\n  min-height: 20px;\n  padding: 2px 8px !important;\n  border-radius: 999px !important;\n  line-height: 1.2 !important;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n  box-sizing: border-box;\n  overflow: visible !important;\n  background: var(--mmts-urgent-bg) !important;\n  color: #ffffff !important;\n}\n\n/* Beat Mattermost 12.1.1 #unreadMentions:not(.urgent) { padding-inline: 0 } so Drafts icon+count pills never clip */\nhtml[data-mm-theme] #SidebarContainer .SidebarDrafts .SidebarLink .badge,\nhtml[data-mm-theme] #SidebarContainer .SidebarDrafts .SidebarLink #unreadMentions,\nhtml[data-mm-theme] #SidebarContainer .SidebarDrafts .SidebarLink #unreadMentions:not(.urgent) {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 5px !important;\n  width: auto !important;\n  min-width: 28px !important;\n  height: auto !important;\n  min-height: 22px !important;\n  padding: 2px 9px !important;\n  padding-inline: 9px !important;\n  margin-inline: 4px 0 !important;\n  border-radius: 999px !important;\n  line-height: 1.2 !important;\n  font-size: 11.5px !important;\n  font-weight: 700 !important;\n  font-variant-numeric: tabular-nums !important;\n  overflow: visible !important;\n  box-sizing: border-box !important;\n  background: var(--mmts-unread-bg) !important;\n  color: var(--mmts-unread-text) !important;\n}\n\nhtml[data-mm-theme] #SidebarContainer .SidebarDrafts .SidebarLink .badge .icon,\nhtml[data-mm-theme] #SidebarContainer .SidebarDrafts .SidebarLink #unreadMentions .icon {\n  display: inline-flex !important;\n  align-items: center;\n  justify-content: center;\n  margin: 0 !important;\n  padding: 0 !important;\n  width: auto !important;\n  height: auto !important;\n  line-height: 1 !important;\n  color: inherit !important;\n  fill: currentColor !important;\n}\n\nhtml[data-mm-theme] #SidebarContainer .SidebarDrafts .SidebarLink .badge .icon svg,\nhtml[data-mm-theme] #SidebarContainer .SidebarDrafts .SidebarLink #unreadMentions .icon svg {\n  fill: currentColor !important;\n  color: inherit !important;\n}\n\n/* Channel Header */\nhtml[data-mm-theme] #channel-header,\nhtml[data-mm-theme] .channel-header {\n  background: var(--mmts-channel-header-bg) !important;\n  color: var(--mmts-text) !important;\n  border-bottom: 1px solid var(--mmts-border-soft) !important;\n  position: relative;\n}\n\nhtml[data-mm-theme] #channel-header .heading,\nhtml[data-mm-theme] .channel-header .heading,\nhtml[data-mm-theme] .channel-header__title {\n  color: var(--mmts-text) !important;\n}\n\nhtml[data-mm-theme] .channel-header__description,\nhtml[data-mm-theme] .channel-header__links,\nhtml[data-mm-theme] .channel-header__info {\n  color: var(--mmts-text-muted) !important;\n}\n\n/* Center Channel Stream & Quera Chat UI Override (both polarities from ms 0).\n   Strictly excludes com.vahedi.agent-fx cards via :not([data-abg-fx=\"1\"]). */\nhtml[data-mm-theme] #post-list,\nhtml[data-mm-theme] .post-list__content,\nhtml[data-mm-theme] .post-list-holder-by-time {\n  background-color: transparent !important;\n}\n\nhtml[data-mm-theme] body .post:not(.post--system):not([data-abg-fx=\"1\"]) .post__body,\nhtml[data-mm-theme] body.mm-chat-ui--light-theme .post:not(.post--system):not([data-abg-fx=\"1\"]) .post__body,\nhtml[data-mm-theme] body.mm-chat-ui--dark-theme .post:not(.post--system):not([data-abg-fx=\"1\"]) .post__body {\n  background: var(--mmts-bubble-other) !important;\n  color: var(--mmts-text) !important;\n  border: 1px solid var(--mmts-bubble-other-border) !important;\n  border-radius: 8px;\n}\n\nhtml[data-mm-theme] body .post.current--user:not(.post--system):not([data-abg-fx=\"1\"]) .post__body,\nhtml[data-mm-theme] body.mm-chat-ui--light-theme .post.current--user:not(.post--system):not([data-abg-fx=\"1\"]) .post__body,\nhtml[data-mm-theme] body.mm-chat-ui--dark-theme .post.current--user:not(.post--system):not([data-abg-fx=\"1\"]) .post__body {\n  background: var(--mmts-bubble-self) !important;\n  color: var(--mmts-text-self) !important;\n  border: 1px solid var(--mmts-bubble-self-border) !important;\n}\n\nhtml[data-mm-theme] body .post:not(.post--system):not([data-abg-fx=\"1\"]) .post__body a,\nhtml[data-mm-theme] body.mm-chat-ui--dark-theme .post:not(.post--system):not([data-abg-fx=\"1\"]) .post__body a,\nhtml[data-mm-theme] body.mm-chat-ui--light-theme .post:not(.post--system):not([data-abg-fx=\"1\"]) .post__body a {\n  color: var(--mmts-link) !important;\n}\n\nhtml[data-mm-theme] body .post.current--user:not(.post--system):not([data-abg-fx=\"1\"]) .post__body a {\n  color: var(--mmts-link-self) !important;\n}\n\nhtml[data-mm-theme] .post .post__header .user-name {\n  color: var(--mmts-text) !important;\n}\n\nhtml[data-mm-theme] .post .post__header .post__time {\n  color: var(--mmts-text-muted) !important;\n}\n\nhtml[data-mm-theme] .post-message__text {\n  color: inherit;\n  unicode-bidi: plaintext;\n}\n\nhtml[data-mm-theme] .post-message__text code {\n  background: var(--mmts-code-bg) !important;\n  color: var(--mmts-code-text) !important;\n  border: 1px solid var(--mmts-border-soft);\n  border-radius: 4px;\n  padding: 1px 5px;\n}\n\nhtml[data-mm-theme] .post-message__text pre {\n  background: var(--mmts-pre-bg) !important;\n  color: var(--mmts-pre-text) !important;\n  border: 1px solid var(--mmts-border-soft) !important;\n  border-radius: 6px;\n}\n\nhtml[data-mm-theme] .post-message__text pre code {\n  background: transparent !important;\n  color: inherit !important;\n  border: 0 !important;\n  padding: 0 !important;\n}\n\nhtml[data-mm-theme] .post-message__text blockquote {\n  border-inline-start: 3px solid var(--mmts-accent) !important;\n  color: var(--mmts-text-muted) !important;\n  background: var(--mmts-quote-bg);\n  padding: 4px 10px;\n  border-radius: 0 4px 4px 0;\n}\n\n/* Date & New Messages Separators */\nhtml[data-mm-theme] .date-separator .separator__hr,\nhtml[data-mm-theme] .NotificationSeparator .separator__hr {\n  border-color: var(--mmts-border-soft) !important;\n}\n\nhtml[data-mm-theme] .date-separator .separator__text {\n  background: var(--mmts-pill-bg) !important;\n  color: var(--mmts-pill-text) !important;\n  border: 1px solid var(--mmts-border-soft) !important;\n  border-radius: 999px;\n  padding: 2px 12px;\n}\n\nhtml[data-mm-theme] .NotificationSeparator .separator__text {\n  background: var(--mmts-canvas) !important;\n  color: var(--mmts-new-msg) !important;\n  font-weight: 700;\n}\n\n/* Reactions, ThreadFooter & Hover Post Menu */\nhtml[data-mm-theme] .Reaction,\nhtml[data-mm-theme] .reaction-chip {\n  background: var(--mmts-reaction-bg) !important;\n  color: var(--mmts-text) !important;\n  border: 1px solid var(--mmts-border-soft) !important;\n}\n\nhtml[data-mm-theme] .Reaction:hover,\nhtml[data-mm-theme] .Reaction--reacted {\n  border-color: var(--mmts-accent) !important;\n  background: var(--mmts-reaction-active-bg) !important;\n}\n\nhtml[data-mm-theme] .ThreadFooter {\n  color: var(--mmts-text-muted) !important;\n}\n\nhtml[data-mm-theme] .ThreadFooter .ThreadFooter__follow-btn,\nhtml[data-mm-theme] .ThreadFooter .btn-link {\n  color: var(--mmts-link) !important;\n}\n\nhtml[data-mm-theme] .post-menu {\n  background: var(--mmts-surface-raised) !important;\n  border: 1px solid var(--mmts-border-strong) !important;\n  box-shadow: var(--mmts-elevation-menu);\n}\n\nhtml[data-mm-theme] .post-menu__item {\n  color: var(--mmts-text) !important;\n}\n\n/* Composer: single outer frame on .AdvancedTextEditor__body only (no double border or inner textarea ring) */\nhtml[data-mm-theme] #create_post,\nhtml[data-mm-theme] .post-create__container {\n  background: transparent !important;\n}\n\nhtml[data-mm-theme] .AdvancedTextEditor {\n  background: transparent !important;\n  border: 0 !important;\n  border-radius: 0 !important;\n  box-shadow: none !important;\n}\n\nhtml[data-mm-theme] .AdvancedTextEditor__body {\n  background: var(--mmts-composer-bg) !important;\n  border: 1.5px solid var(--mmts-input-border) !important;\n  border-radius: 10px !important;\n  box-shadow: none !important;\n  transition: border-color 140ms ease, box-shadow 140ms ease;\n}\n\nhtml[data-mm-theme] .AdvancedTextEditor__body:hover {\n  border-color: var(--mmts-border-strong) !important;\n}\n\nhtml[data-mm-theme] .AdvancedTextEditor__body:focus-within {\n  border-color: var(--mmts-focus-ring) !important;\n  box-shadow: 0 0 0 2px rgba(var(--mmts-focus-ring-rgb), 0.28) !important;\n  outline: none !important;\n}\n\nhtml[data-mm-theme] #post_textbox,\nhtml[data-mm-theme] #reply_textbox,\nhtml[data-mm-theme] #edit_textbox,\nhtml[data-mm-theme] .AdvancedTextEditor .custom-textarea,\nhtml[data-mm-theme] .AdvancedTextEditor .custom-textarea:focus,\nhtml[data-mm-theme] .AdvancedTextEditor .custom-textarea:focus-visible,\nhtml[data-mm-theme] .AdvancedTextEditor__cell:focus,\nhtml[data-mm-theme] .AdvancedTextEditor__cell:focus-visible {\n  background: transparent !important;\n  color: var(--mmts-text) !important;\n  border: 0 !important;\n  outline: none !important;\n  box-shadow: none !important;\n}\n\nhtml[data-mm-theme] #post_textbox::placeholder,\nhtml[data-mm-theme] #reply_textbox::placeholder,\nhtml[data-mm-theme] #edit_textbox::placeholder,\nhtml[data-mm-theme] .AdvancedTextEditor .custom-textarea::placeholder {\n  color: var(--mmts-text-muted) !important;\n}\n\nhtml[data-mm-theme] .AdvancedTextEditor__action-button {\n  color: var(--mmts-text-muted) !important;\n}\n\nhtml[data-mm-theme] .AdvancedTextEditor__action-button:hover {\n  background: var(--mmts-reaction-bg) !important;\n  color: var(--mmts-text) !important;\n}\n\nhtml[data-mm-theme] .splitSendButton:not(.disabled) {\n  background: var(--mmts-button-bg) !important;\n  color: var(--mmts-button-text) !important;\n}\n\nhtml[data-mm-theme] .AdvancedTextEditor__footer .help__text,\nhtml[data-mm-theme] .AdvancedTextEditor__footer .help__text a,\nhtml[data-mm-theme] .AdvancedTextEditor__footer .help__text button {\n  color: var(--mmts-text-muted) !important;\n}\n\nhtml[data-mm-theme] .AdvancedTextEditor__send-btn,\nhtml[data-mm-theme] .btn-primary,\nhtml[data-mm-theme] button.btn.btn-primary {\n  background: var(--mmts-button-bg) !important;\n  color: var(--mmts-button-text) !important;\n  border-color: transparent !important;\n}\n\nhtml[data-mm-theme] .AdvancedTextEditor__send-btn:hover,\nhtml[data-mm-theme] .btn-primary:hover {\n  background: var(--mmts-button-hover) !important;\n}\n\n/* Far-right Mattermost Plugin App Bar & Shell Wrapper */\nhtml[data-mm-theme] .app-bar {\n  background: var(--mmts-team-bg) !important;\n  color: var(--mmts-sidebar-text) !important;\n  border-inline-start: 1px solid var(--mmts-sidebar-divider) !important;\n}\n\nhtml[data-mm-theme] .app-bar__top .app-bar__divider {\n  border-top-color: var(--mmts-sidebar-divider) !important;\n}\n\nhtml[data-mm-theme] .app-bar__top .app-bar__icon .app-bar__icon-inner:hover,\nhtml[data-mm-theme] .app-bar__top .app-bar__icon span:not(.pulsating_dot):hover {\n  box-shadow: 0 0 0 2px var(--mmts-sidebar-active-border) !important;\n}\n\nhtml[data-mm-theme] .app-bar__top .app-bar__icon--active::before {\n  background-color: var(--mmts-sidebar-active-border) !important;\n}\n\nhtml[data-mm-theme] .app-bar__bottom .app_bar__marketplace_button {\n  color: var(--mmts-sidebar-muted) !important;\n}\n\nhtml[data-mm-theme] .app-bar__bottom .app_bar__marketplace_button:hover {\n  background: var(--mmts-sidebar-hover) !important;\n  color: var(--mmts-sidebar-text) !important;\n}\n\nhtml[data-mm-theme] #root .main-wrapper {\n  border-color: var(--mmts-sidebar-divider) !important;\n}\n\n/* RHS Thread / Search Sidebar */\nhtml[data-mm-theme] #sidebar-right,\nhtml[data-mm-theme] .sidebar--right,\nhtml[data-mm-theme] .post-right__container.ThreadViewer {\n  background: var(--mmts-rhs-bg) !important;\n  color: var(--mmts-text) !important;\n  border-inline-start: 1px solid var(--mmts-border-soft) !important;\n}\n\nhtml[data-mm-theme] .sidebar--right__header {\n  background: var(--mmts-channel-header-bg) !important;\n  color: var(--mmts-text) !important;\n  border-bottom: 1px solid var(--mmts-border-soft) !important;\n}\n\n/* Modals, Settings Modal, Dropdowns, Popovers, Emoji Picker */\nhtml[data-mm-theme] .modal-content,\nhtml[data-mm-theme] .SettingsModal .modal-content,\nhtml[data-mm-theme] .GenericModal .modal-content {\n  background: var(--mmts-surface-raised) !important;\n  color: var(--mmts-text) !important;\n  border: 1px solid var(--mmts-border-strong) !important;\n  box-shadow: var(--mmts-elevation-modal);\n}\n\nhtml[data-mm-theme] .modal-header,\nhtml[data-mm-theme] .modal-footer,\nhtml[data-mm-theme] .SettingsModal .settings-table .settings-links {\n  border-color: var(--mmts-border-soft) !important;\n}\n\nhtml[data-mm-theme] .SettingsModal .nav-pills > li.active > button,\nhtml[data-mm-theme] .SettingsModal .nav-pills > li.active > a {\n  background: var(--mmts-sidebar-active-bg) !important;\n  color: var(--mmts-sidebar-active-text) !important;\n  border-inline-start: 3px solid var(--mmts-accent);\n}\n\nhtml[data-mm-theme] .dropdown-menu,\nhtml[data-mm-theme] .emoji-picker,\nhtml[data-mm-theme] .suggestion-list__content {\n  background: var(--mmts-surface-raised) !important;\n  color: var(--mmts-text) !important;\n  border: 1px solid var(--mmts-border-strong) !important;\n  box-shadow: var(--mmts-elevation-menu);\n}\n\nhtml[data-mm-theme] .dropdown-menu > li > a,\nhtml[data-mm-theme] .dropdown-menu > li > button {\n  color: var(--mmts-text) !important;\n}\n\nhtml[data-mm-theme] .dropdown-menu > li > a:hover,\nhtml[data-mm-theme] .dropdown-menu > li > button:hover {\n  background: var(--mmts-reaction-bg) !important;\n}\n\n/* Harmonized coexistence with com.vahedi.agent-fx Quick-Insert Composer Bar */\nhtml[data-mm-theme-polarity=\"dark\"] .abg-composer-bar:not([data-abg-collapsed=\"1\"]) {\n  background: var(--mmts-surface-raised) !important;\n  border: 1px solid var(--mmts-border-strong) !important;\n}\n\nhtml[data-mm-theme-polarity=\"light\"] .abg-composer-bar:not([data-abg-collapsed=\"1\"]) {\n  background: var(--mmts-bubble-other) !important;\n  border: 1px solid var(--mmts-border-strong) !important;\n}\n\n/* Custom Scrollbars */\nhtml[data-mm-theme] ::-webkit-scrollbar {\n  width: 9px;\n  height: 9px;\n}\n\nhtml[data-mm-theme] ::-webkit-scrollbar-track {\n  background: transparent;\n}\n\nhtml[data-mm-theme] ::-webkit-scrollbar-thumb {\n  background: var(--mmts-scrollbar);\n  border-radius: 999px;\n  border: 2px solid transparent;\n  background-clip: padding-box;\n}\n\nhtml[data-mm-theme] ::-webkit-scrollbar-thumb:hover {\n  background: var(--mmts-accent);\n  background-clip: padding-box;\n}\n\n\n/* --- chess.css --- */\n/* com.vahedi.theme-studio: Chess Obsidian (Dark) & Chess Ivory Salon (Light) */\n\nhtml[data-mm-theme=\"chess-dark\"] {\n  color-scheme: dark;\n  --mmts-canvas: #121316;\n  --mmts-canvas-rgb: 18, 19, 22;\n  --mmts-rhs-bg: #15171b;\n  --mmts-surface-raised: #1e2026;\n  --mmts-composer-bg: #181a1f;\n  --mmts-channel-header-bg: #16181d;\n\n  --mmts-team-bg: #120e0c;\n  --mmts-team-bg-rgb: 18, 14, 12;\n  --mmts-team-tile-bg: #231c17;\n  --mmts-sidebar: #191411;\n  --mmts-sidebar-rgb: 25, 20, 17;\n  --mmts-sidebar-header: #1f1915;\n  --mmts-sidebar-header-rgb: 31, 25, 21;\n  --mmts-sidebar-text: #e9e0d0;\n  --mmts-sidebar-text-rgb: 233, 224, 208;\n  --mmts-sidebar-muted: #b5a693;\n  --mmts-sidebar-hover: rgba(217, 169, 78, 0.14);\n  --mmts-sidebar-hover-rgb: 217, 169, 78;\n  --mmts-sidebar-active-bg: rgba(217, 169, 78, 0.2);\n  --mmts-sidebar-active-border: #d9a94e;\n  --mmts-sidebar-active-border-rgb: 217, 169, 78;\n  --mmts-sidebar-active-text: #faf3e4;\n  --mmts-sidebar-active-text-rgb: 250, 243, 228;\n  --mmts-sidebar-unread: #f3dca8;\n  --mmts-sidebar-unread-rgb: 243, 220, 168;\n  --mmts-sidebar-divider: rgba(217, 169, 78, 0.16);\n\n  --mmts-header-bg: #14110f;\n  --mmts-header-bg-rgb: 20, 17, 15;\n  --mmts-header-text: #efe7d8;\n  --mmts-header-text-rgb: 239, 231, 216;\n  --mmts-header-border: rgba(217, 169, 78, 0.24);\n  --mmts-header-input-bg: #221d18;\n  --mmts-header-input-border: rgba(217, 169, 78, 0.34);\n\n  --mmts-bubble-other: #1d1f24;\n  --mmts-bubble-other-border: rgba(237, 230, 216, 0.11);\n  --mmts-bubble-self: #1a3027;\n  --mmts-bubble-self-border: rgba(217, 169, 78, 0.28);\n\n  --mmts-text: #ede6d8;\n  --mmts-text-rgb: 237, 230, 216;\n  --mmts-text-self: #f2efe8;\n  --mmts-text-muted: #b5ac9b;\n\n  --mmts-accent: #d9a94e;\n  --mmts-link: #e5b963;\n  --mmts-link-rgb: 229, 185, 99;\n  --mmts-link-self: #f0ca7a;\n  --mmts-button-bg: #d9a94e;\n  --mmts-button-bg-rgb: 217, 169, 78;\n  --mmts-button-hover: #e5bb6a;\n  --mmts-button-text: #16120b;\n  --mmts-button-text-rgb: 22, 18, 11;\n  --mmts-unread-bg: #e0b35a;\n  --mmts-unread-bg-rgb: 224, 179, 90;\n  --mmts-unread-text: #16120b;\n  --mmts-unread-text-rgb: 22, 18, 11;\n  --mmts-mention-hl-bg: rgba(217, 169, 78, 0.18);\n  --mmts-new-msg: #e5b963;\n  --mmts-new-msg-rgb: 229, 185, 99;\n\n  --mmts-online: #3da374;\n  --mmts-away: #e0b35a;\n  --mmts-dnd: #d15b56;\n  --mmts-error: #eb7a75;\n\n  --mmts-focus-ring: #e5b963;\n  --mmts-focus-ring-rgb: 229, 185, 99;\n  --mmts-urgent-bg: #b42336;\n  --mmts-chess-tile: rgba(217, 169, 78, 0.072);\n  --mmts-chess-grain: rgba(217, 169, 78, 0.02);\n  --mmts-chess-vignette: rgba(217, 169, 78, 0.075);\n  --mmts-chess-crest: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'%3E%3Cg fill='none' stroke='%23d9a94e' stroke-opacity='0.14' stroke-width='2.2' stroke-linejoin='round'%3E%3Cpath d='M60 12v14M53 19h14'/%3E%3Cpath d='M48 39c0-9 6-14 12-14s12 5 12 14c0 8-5 11-5 18H53c0-7-5-10-5-18z'/%3E%3Cpath d='M42 57h36l-4 32H46zM36 89h48v9H36zM32 98h56v8H32z'/%3E%3Ccircle cx='60' cy='60' r='55' stroke-opacity='0.09' stroke-dasharray='4 5'/%3E%3C/g%3E%3C/svg%3E\");\n  --mmts-input-border: #7a7060;\n  --mmts-border-soft: rgba(237, 230, 216, 0.12);\n  --mmts-border-strong: rgba(217, 169, 78, 0.34);\n  --mmts-code-bg: #262930;\n  --mmts-code-text: #f3dfb3;\n  --mmts-pre-bg: #0c0d10;\n  --mmts-pre-text: #ede6d8;\n  --mmts-quote-bg: rgba(217, 169, 78, 0.06);\n  --mmts-pill-bg: #1e2026;\n  --mmts-pill-text: #e5b963;\n  --mmts-reaction-bg: #23262d;\n  --mmts-reaction-active-bg: rgba(217, 169, 78, 0.2);\n  --mmts-selection-bg: rgba(217, 169, 78, 0.32);\n  --mmts-selection-text: #faf6ee;\n  --mmts-scrollbar: rgba(217, 169, 78, 0.32);\n  --mmts-elevation-menu: 0 8px 24px rgba(0, 0, 0, 0.45);\n  --mmts-elevation-modal: 0 18px 48px rgba(0, 0, 0, 0.6);\n\n  /* Widget board tokens */\n  --mmts-sq-light: #e7d7b8;\n  --mmts-sq-dark: #7d5b3e;\n  --mmts-sq-coord-light: #5c4129;\n  --mmts-sq-coord-dark: #f0e2c6;\n  --mmts-dock-bg: #1f1915;\n  --mmts-dock-border: rgba(217, 169, 78, 0.52);\n  --mmts-dock-text: #f3e8d2;\n  --mmts-dock-icon: #e5b963;\n}\n\nhtml[data-mm-theme=\"chess-light\"] {\n  color-scheme: light;\n  --mmts-canvas: #f7f2e7;\n  --mmts-canvas-rgb: 247, 242, 231;\n  --mmts-rhs-bg: #f1eadb;\n  --mmts-surface-raised: #fbf8f1;\n  --mmts-composer-bg: #faf7f0;\n  --mmts-channel-header-bg: #f3ede0;\n\n  --mmts-team-bg: #1b140f;\n  --mmts-team-bg-rgb: 27, 20, 15;\n  --mmts-team-tile-bg: #2f231b;\n  --mmts-sidebar: #241b15;\n  --mmts-sidebar-rgb: 36, 27, 21;\n  --mmts-sidebar-header: #2d221b;\n  --mmts-sidebar-header-rgb: 45, 34, 27;\n  --mmts-sidebar-text: #f4ece0;\n  --mmts-sidebar-text-rgb: 244, 236, 224;\n  --mmts-sidebar-muted: #c4b49f;\n  --mmts-sidebar-hover: rgba(217, 169, 78, 0.16);\n  --mmts-sidebar-hover-rgb: 217, 169, 78;\n  --mmts-sidebar-active-bg: rgba(217, 169, 78, 0.24);\n  --mmts-sidebar-active-border: #d9a94e;\n  --mmts-sidebar-active-border-rgb: 217, 169, 78;\n  --mmts-sidebar-active-text: #fff9ee;\n  --mmts-sidebar-active-text-rgb: 255, 249, 238;\n  --mmts-sidebar-unread: #fae6b8;\n  --mmts-sidebar-unread-rgb: 250, 230, 184;\n  --mmts-sidebar-divider: rgba(217, 169, 78, 0.22);\n\n  --mmts-header-bg: #1f1712;\n  --mmts-header-bg-rgb: 31, 23, 18;\n  --mmts-header-text: #f4ece0;\n  --mmts-header-text-rgb: 244, 236, 224;\n  --mmts-header-border: rgba(217, 169, 78, 0.35);\n  --mmts-header-input-bg: #32261e;\n  --mmts-header-input-border: rgba(217, 169, 78, 0.4);\n\n  --mmts-bubble-other: #efe8da;\n  --mmts-bubble-other-border: rgba(92, 74, 52, 0.22);\n  --mmts-bubble-self: #e1ece4;\n  --mmts-bubble-self-border: rgba(31, 90, 66, 0.28);\n\n  --mmts-text: #1f1a14;\n  --mmts-text-rgb: 31, 26, 20;\n  --mmts-text-self: #17261e;\n  --mmts-text-muted: #594f42;\n\n  --mmts-accent: #1f5a42;\n  --mmts-link: #7d5410;\n  --mmts-link-rgb: 125, 84, 16;\n  --mmts-link-self: #6b470c;\n  --mmts-button-bg: #1f5a42;\n  --mmts-button-bg-rgb: 31, 90, 66;\n  --mmts-button-hover: #174633;\n  --mmts-button-text: #fbf8f1;\n  --mmts-button-text-rgb: 251, 248, 241;\n  --mmts-unread-bg: #d9a94e;\n  --mmts-unread-bg-rgb: 217, 169, 78;\n  --mmts-unread-text: #1a140b;\n  --mmts-unread-text-rgb: 26, 20, 11;\n  --mmts-mention-hl-bg: rgba(217, 169, 78, 0.28);\n  --mmts-new-msg: #7d5410;\n  --mmts-new-msg-rgb: 125, 84, 16;\n\n  --mmts-online: #1f6f4f;\n  --mmts-away: #9a6510;\n  --mmts-dnd: #a62632;\n  --mmts-error: #a11e2b;\n\n  --mmts-focus-ring: #1f5a42;\n  --mmts-focus-ring-rgb: 31, 90, 66;\n  --mmts-urgent-bg: #a92237;\n  --mmts-chess-tile: rgba(122, 86, 48, 0.056);\n  --mmts-chess-grain: rgba(92, 68, 42, 0.015);\n  --mmts-chess-vignette: rgba(31, 90, 66, 0.035);\n  --mmts-chess-crest: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'%3E%3Cg fill='none' stroke='%235a3d20' stroke-opacity='0.07' stroke-width='2.2' stroke-linejoin='round'%3E%3Cpath d='M60 12v14M53 19h14'/%3E%3Cpath d='M48 39c0-9 6-14 12-14s12 5 12 14c0 8-5 11-5 18H53c0-7-5-10-5-18z'/%3E%3Cpath d='M42 57h36l-4 32H46zM36 89h48v9H36zM32 98h56v8H32z'/%3E%3Ccircle cx='60' cy='60' r='55' stroke-opacity='0.055' stroke-dasharray='4 5'/%3E%3C/g%3E%3C/svg%3E\");\n  --mmts-input-border: #786b59;\n  --mmts-border-soft: rgba(92, 74, 52, 0.18);\n  --mmts-border-strong: rgba(92, 74, 52, 0.34);\n  --mmts-code-bg: #e7dfd0;\n  --mmts-code-text: #2a2117;\n  --mmts-pre-bg: #231b15;\n  --mmts-pre-text: #f3ecdf;\n  --mmts-quote-bg: rgba(31, 90, 66, 0.06);\n  --mmts-pill-bg: #ece4d3;\n  --mmts-pill-text: #3b3024;\n  --mmts-reaction-bg: #eae2d2;\n  --mmts-reaction-active-bg: rgba(31, 90, 66, 0.15);\n  --mmts-selection-bg: rgba(31, 90, 66, 0.22);\n  --mmts-selection-text: #15120d;\n  --mmts-scrollbar: rgba(92, 74, 52, 0.32);\n  --mmts-elevation-menu: 0 8px 24px rgba(36, 27, 21, 0.18);\n  --mmts-elevation-modal: 0 18px 48px rgba(36, 27, 21, 0.26);\n\n  /* Widget board tokens */\n  --mmts-sq-light: #efe2c6;\n  --mmts-sq-dark: #8c6340;\n  --mmts-sq-coord-light: #5c3f26;\n  --mmts-sq-coord-dark: #f7eedc;\n  --mmts-dock-bg: #241b15;\n  --mmts-dock-border: rgba(217, 169, 78, 0.65);\n  --mmts-dock-text: #f7efe0;\n  --mmts-dock-icon: #e5b963;\n}\n\n/* Chess architectural identity motif: inlaid board pattern, Staunton crest, and brass checkered rail */\nhtml[data-mm-theme-family=\"chess\"] #channel-header::after,\nhtml[data-mm-theme-family=\"chess\"] .channel-header::after {\n  content: \"\";\n  position: absolute;\n  inset-inline: 0;\n  bottom: 0;\n  height: 3px;\n  pointer-events: none;\n  background: repeating-linear-gradient(\n    90deg,\n    var(--mmts-accent) 0 14px,\n    transparent 14px 28px\n  );\n  opacity: 0.5;\n}\n\nhtml[data-mm-theme-family=\"chess\"] #channel_view,\nhtml[data-mm-theme-family=\"chess\"] .channel-view {\n  background-image:\n    var(--mmts-chess-crest),\n    radial-gradient(ellipse at 50% 0%, var(--mmts-chess-vignette), transparent 62%),\n    linear-gradient(45deg, var(--mmts-chess-tile) 25%, transparent 25%),\n    linear-gradient(-45deg, var(--mmts-chess-tile) 25%, transparent 25%),\n    linear-gradient(45deg, transparent 75%, var(--mmts-chess-tile) 75%),\n    linear-gradient(-45deg, transparent 75%, var(--mmts-chess-tile) 75%),\n    repeating-linear-gradient(135deg, var(--mmts-chess-grain) 0 2px, transparent 2px 14px);\n  background-size: 168px 168px, 100% 340px, 56px 56px, 56px 56px, 56px 56px, 56px 56px, auto;\n  background-position: right 28px bottom 92px, top center, 0 0, 0 28px, 28px -28px, -28px 0, 0 0;\n  background-repeat: no-repeat, no-repeat, repeat, repeat, repeat, repeat, repeat;\n}\n\nhtml[data-mm-theme-family=\"chess\"] #sidebar-right,\nhtml[data-mm-theme-family=\"chess\"] .sidebar--right {\n  background-image:\n    linear-gradient(45deg, var(--mmts-chess-tile) 25%, transparent 25%),\n    linear-gradient(-45deg, var(--mmts-chess-tile) 25%, transparent 25%),\n    linear-gradient(45deg, transparent 75%, var(--mmts-chess-tile) 75%),\n    linear-gradient(-45deg, transparent 75%, var(--mmts-chess-tile) 75%);\n  background-size: 44px 44px;\n  background-position: 0 0, 0 22px, 22px -22px, -22px 0;\n}\n\nhtml[data-mm-theme-family=\"chess\"] #SidebarContainer {\n  background-image:\n    linear-gradient(180deg, rgba(217, 169, 78, 0.045), transparent 220px),\n    repeating-linear-gradient(90deg, rgba(217, 169, 78, 0.018) 0 2px, transparent 2px 18px) !important;\n}\n\nhtml[data-mm-theme-family=\"chess\"] #SidebarContainer .SidebarHeader,\nhtml[data-mm-theme-family=\"chess\"] #SidebarContainer .team__header {\n  position: relative;\n}\n\nhtml[data-mm-theme-family=\"chess\"] #SidebarContainer .SidebarHeader::after,\nhtml[data-mm-theme-family=\"chess\"] #SidebarContainer .team__header::after {\n  content: \"\";\n  position: absolute;\n  inset-inline: 0;\n  bottom: 0;\n  height: 3px;\n  pointer-events: none;\n  background: repeating-linear-gradient(\n    90deg,\n    rgba(217, 169, 78, 0.5) 0 10px,\n    rgba(217, 169, 78, 0.08) 10px 20px\n  );\n}\n\nhtml[data-mm-theme-family=\"chess\"] body .post:not(.post--system):not([data-abg-fx=\"1\"]) .post__body,\nhtml[data-mm-theme-family=\"chess\"] body.mm-chat-ui--light-theme .post:not(.post--system):not([data-abg-fx=\"1\"]) .post__body,\nhtml[data-mm-theme-family=\"chess\"] body.mm-chat-ui--dark-theme .post:not(.post--system):not([data-abg-fx=\"1\"]) .post__body {\n  border-inline-start: 2.5px solid var(--mmts-border-strong) !important;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 1px 4px rgba(0, 0, 0, 0.12);\n}\n\nhtml[data-mm-theme-family=\"chess\"] body .post.current--user:not(.post--system):not([data-abg-fx=\"1\"]) .post__body,\nhtml[data-mm-theme-family=\"chess\"] body.mm-chat-ui--light-theme .post.current--user:not(.post--system):not([data-abg-fx=\"1\"]) .post__body,\nhtml[data-mm-theme-family=\"chess\"] body.mm-chat-ui--dark-theme .post.current--user:not(.post--system):not([data-abg-fx=\"1\"]) .post__body {\n  border-inline-start: 2.5px solid var(--mmts-accent) !important;\n  box-shadow: inset 0 1px 0 rgba(217, 169, 78, 0.18), 0 1px 4px rgba(0, 0, 0, 0.12);\n}\n\nhtml[data-mm-theme-family=\"chess\"] .date-separator .separator__text {\n  border-radius: 6px;\n  border: 1px solid var(--mmts-border-strong) !important;\n  font-variant-numeric: tabular-nums;\n  letter-spacing: 0.02em;\n}\n\nhtml[data-mm-theme-family=\"chess\"] .AdvancedTextEditor__body {\n  border-top: 2.5px solid var(--mmts-accent) !important;\n}\n\n/* Gentle brass shimmer on header hairline only when full motion is active */\nhtml[data-mm-theme-family=\"chess\"][data-mm-theme-motion=\"full\"] #channel-header::after {\n  animation: mmts-brass-sheen 7s ease-in-out infinite alternate;\n}\n\n@keyframes mmts-brass-sheen {\n  from { opacity: 0.3; }\n  to { opacity: 0.6; }\n}\n\n\n/* --- christmas.css --- */\n/* com.vahedi.theme-studio: Christmas Midnight Pine (Dark) & Frosted Chalet (Light) */\n\nhtml[data-mm-theme=\"christmas-dark\"] {\n  color-scheme: dark;\n  --mmts-canvas: #0f181a;\n  --mmts-canvas-rgb: 15, 24, 26;\n  --mmts-rhs-bg: #121d20;\n  --mmts-surface-raised: #17272a;\n  --mmts-composer-bg: #142023;\n  --mmts-channel-header-bg: #122120;\n\n  --mmts-team-bg: #081713;\n  --mmts-team-bg-rgb: 8, 23, 19;\n  --mmts-team-tile-bg: #14332a;\n  --mmts-sidebar: #0d211b;\n  --mmts-sidebar-rgb: 13, 33, 27;\n  --mmts-sidebar-header: #112b23;\n  --mmts-sidebar-header-rgb: 17, 43, 35;\n  --mmts-sidebar-text: #ecf3ee;\n  --mmts-sidebar-text-rgb: 236, 243, 238;\n  --mmts-sidebar-muted: #a4bfb3;\n  --mmts-sidebar-hover: rgba(226, 178, 82, 0.14);\n  --mmts-sidebar-hover-rgb: 226, 178, 82;\n  --mmts-sidebar-active-bg: rgba(226, 178, 82, 0.18);\n  --mmts-sidebar-active-border: #e2b252;\n  --mmts-sidebar-active-border-rgb: 226, 178, 82;\n  --mmts-sidebar-active-text: #fff8e8;\n  --mmts-sidebar-active-text-rgb: 255, 248, 232;\n  --mmts-sidebar-unread: #f7e3b7;\n  --mmts-sidebar-unread-rgb: 247, 227, 183;\n  --mmts-sidebar-divider: rgba(226, 178, 82, 0.16);\n\n  --mmts-header-bg: #0b1c17;\n  --mmts-header-bg-rgb: 11, 28, 23;\n  --mmts-header-text: #eff5f1;\n  --mmts-header-text-rgb: 239, 245, 241;\n  --mmts-header-border: rgba(226, 178, 82, 0.28);\n  --mmts-header-input-bg: #163029;\n  --mmts-header-input-border: rgba(226, 178, 82, 0.34);\n\n  --mmts-bubble-other: #172427;\n  --mmts-bubble-other-border: rgba(238, 243, 240, 0.1);\n  --mmts-bubble-self: #183329;\n  --mmts-bubble-self-border: rgba(226, 178, 82, 0.25);\n\n  --mmts-text: #eef3f0;\n  --mmts-text-rgb: 238, 243, 240;\n  --mmts-text-self: #f1f7f3;\n  --mmts-text-muted: #a8bbb8;\n\n  --mmts-accent: #e2b252;\n  --mmts-link: #f0c36a;\n  --mmts-link-rgb: 240, 195, 106;\n  --mmts-link-self: #f4ce7e;\n  --mmts-button-bg: #e2b252;\n  --mmts-button-bg-rgb: 226, 178, 82;\n  --mmts-button-hover: #ecc470;\n  --mmts-button-text: #181209;\n  --mmts-button-text-rgb: 24, 18, 9;\n  --mmts-unread-bg: #b8293d;\n  --mmts-unread-bg-rgb: 184, 41, 61;\n  --mmts-unread-text: #ffffff;\n  --mmts-unread-text-rgb: 255, 255, 255;\n  --mmts-mention-hl-bg: rgba(184, 41, 61, 0.2);\n  --mmts-new-msg: #f0c36a;\n  --mmts-new-msg-rgb: 240, 195, 106;\n\n  --mmts-online: #3eb584;\n  --mmts-away: #e2b252;\n  --mmts-dnd: #d94a5e;\n  --mmts-error: #f07d8c;\n\n  --mmts-focus-ring: #f0c36a;\n  --mmts-focus-ring-rgb: 240, 195, 106;\n  --mmts-urgent-bg: #b42336;\n  --mmts-xmas-snowcap: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 8'%3E%3Cpath d='M0 3 Q8 0 18 3 T36 2.5 T56 3.5 T76 2 T96 3 L96 0 L0 0 Z' fill='%23f0f9ff' fill-opacity='0.82'/%3E%3Cpath d='M0 3 Q8 0 18 3 T36 2.5 T56 3.5 T76 2 T96 3' fill='none' stroke='%23bae6fd' stroke-opacity='0.45' stroke-width='0.9'/%3E%3C/svg%3E\");\n  --mmts-xmas-flake: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cg fill='none' stroke='%23e6f4fa' stroke-opacity='0.13' stroke-width='1.5' stroke-linecap='round'%3E%3Cpath d='M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1'/%3E%3C/g%3E%3C/svg%3E\");\n  --mmts-xmas-star: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cg fill='none' stroke='%23e2b252' stroke-opacity='0.18' stroke-width='1.5' stroke-linecap='round'%3E%3Cpath d='M12 2.5v19M2.5 12h19M6 6l12 12M18 6L6 18'/%3E%3Ccircle cx='12' cy='12' r='2.5' fill='%23e2b252' fill-opacity='0.14'/%3E%3C/g%3E%3C/svg%3E\");\n  --mmts-input-border: #5f7a77;\n  --mmts-border-soft: rgba(238, 243, 240, 0.12);\n  --mmts-border-strong: rgba(226, 178, 82, 0.34);\n  --mmts-code-bg: #1e2f33;\n  --mmts-code-text: #f6e0b0;\n  --mmts-pre-bg: #091012;\n  --mmts-pre-text: #eef3f0;\n  --mmts-quote-bg: rgba(226, 178, 82, 0.07);\n  --mmts-pill-bg: #162825;\n  --mmts-pill-text: #f0c36a;\n  --mmts-reaction-bg: #1b2d30;\n  --mmts-reaction-active-bg: rgba(184, 41, 61, 0.25);\n  --mmts-selection-bg: rgba(226, 178, 82, 0.3);\n  --mmts-selection-text: #ffffff;\n  --mmts-scrollbar: rgba(168, 187, 184, 0.32);\n  --mmts-elevation-menu: 0 8px 24px rgba(0, 0, 0, 0.45);\n  --mmts-elevation-modal: 0 18px 48px rgba(0, 0, 0, 0.62);\n\n  --mmts-dock-bg: #102a22;\n  --mmts-dock-border: rgba(226, 178, 82, 0.56);\n  --mmts-dock-text: #f2f7f4;\n  --mmts-dock-icon: #f0c36a;\n}\n\nhtml[data-mm-theme=\"christmas-light\"] {\n  color-scheme: light;\n  --mmts-canvas: #f5f8f6;\n  --mmts-canvas-rgb: 245, 248, 246;\n  --mmts-rhs-bg: #edf3f0;\n  --mmts-surface-raised: #ffffff;\n  --mmts-composer-bg: #ffffff;\n  --mmts-channel-header-bg: #f0f5f2;\n\n  --mmts-team-bg: #0c241c;\n  --mmts-team-bg-rgb: 12, 36, 28;\n  --mmts-team-tile-bg: #194235;\n  --mmts-sidebar: #123228;\n  --mmts-sidebar-rgb: 18, 50, 40;\n  --mmts-sidebar-header: #173e32;\n  --mmts-sidebar-header-rgb: 23, 62, 50;\n  --mmts-sidebar-text: #f2f7f4;\n  --mmts-sidebar-text-rgb: 242, 247, 244;\n  --mmts-sidebar-muted: #b2cec3;\n  --mmts-sidebar-hover: rgba(226, 178, 82, 0.16);\n  --mmts-sidebar-hover-rgb: 226, 178, 82;\n  --mmts-sidebar-active-bg: rgba(226, 178, 82, 0.24);\n  --mmts-sidebar-active-border: #e2b252;\n  --mmts-sidebar-active-border-rgb: 226, 178, 82;\n  --mmts-sidebar-active-text: #fff9ec;\n  --mmts-sidebar-active-text-rgb: 255, 249, 236;\n  --mmts-sidebar-unread: #fae6b8;\n  --mmts-sidebar-unread-rgb: 250, 230, 184;\n  --mmts-sidebar-divider: rgba(226, 178, 82, 0.22);\n\n  --mmts-header-bg: #0f2b22;\n  --mmts-header-bg-rgb: 15, 43, 34;\n  --mmts-header-text: #f2f7f4;\n  --mmts-header-text-rgb: 242, 247, 244;\n  --mmts-header-border: rgba(226, 178, 82, 0.35);\n  --mmts-header-input-bg: #1b4437;\n  --mmts-header-input-border: rgba(226, 178, 82, 0.38);\n\n  --mmts-bubble-other: #ebf1ee;\n  --mmts-bubble-other-border: rgba(22, 56, 44, 0.16);\n  --mmts-bubble-self: #dcece5;\n  --mmts-bubble-self-border: rgba(23, 92, 70, 0.24);\n\n  --mmts-text: #162420;\n  --mmts-text-rgb: 22, 36, 32;\n  --mmts-text-self: #12261f;\n  --mmts-text-muted: #485e57;\n\n  --mmts-accent: #a92237;\n  --mmts-link: #a61f34;\n  --mmts-link-rgb: 166, 31, 52;\n  --mmts-link-self: #155742;\n  --mmts-button-bg: #a92237;\n  --mmts-button-bg-rgb: 169, 34, 55;\n  --mmts-button-hover: #8d1a2c;\n  --mmts-button-text: #ffffff;\n  --mmts-button-text-rgb: 255, 255, 255;\n  --mmts-unread-bg: #e2b252;\n  --mmts-unread-bg-rgb: 226, 178, 82;\n  --mmts-unread-text: #1c1407;\n  --mmts-unread-text-rgb: 28, 20, 7;\n  --mmts-mention-hl-bg: rgba(226, 178, 82, 0.26);\n  --mmts-new-msg: #a61f34;\n  --mmts-new-msg-rgb: 166, 31, 52;\n\n  --mmts-online: #156d4c;\n  --mmts-away: #9a6510;\n  --mmts-dnd: #a92237;\n  --mmts-error: #a61f34;\n\n  --mmts-focus-ring: #175c46;\n  --mmts-focus-ring-rgb: 23, 92, 70;\n  --mmts-urgent-bg: #a92237;\n  --mmts-xmas-snowcap: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 8'%3E%3Cpath d='M0 3.5 Q9 0 19 3.5 T38 2.8 T58 4 T78 2.4 T96 3.5 L96 0 L0 0 Z' fill='%23ffffff' fill-opacity='0.96'/%3E%3Cpath d='M0 3.5 Q9 0 19 3.5 T38 2.8 T58 4 T78 2.4 T96 3.5' fill='none' stroke='%235c98b0' stroke-opacity='0.48' stroke-width='1'/%3E%3C/svg%3E\");\n  --mmts-xmas-flake: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cg fill='none' stroke='%232a6e80' stroke-opacity='0.18' stroke-width='1.5' stroke-linecap='round'%3E%3Cpath d='M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1'/%3E%3C/g%3E%3C/svg%3E\");\n  --mmts-xmas-star: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cg fill='none' stroke='%23a9741a' stroke-opacity='0.22' stroke-width='1.5' stroke-linecap='round'%3E%3Cpath d='M12 2.5v19M2.5 12h19M6 6l12 12M18 6L6 18'/%3E%3Ccircle cx='12' cy='12' r='2.5' fill='%23a9741a' fill-opacity='0.16'/%3E%3C/g%3E%3C/svg%3E\");\n  --mmts-input-border: #647b73;\n  --mmts-border-soft: rgba(22, 56, 44, 0.16);\n  --mmts-border-strong: rgba(22, 56, 44, 0.28);\n  --mmts-code-bg: #e3ebe7;\n  --mmts-code-text: #142c24;\n  --mmts-pre-bg: #11241e;\n  --mmts-pre-text: #edf4f0;\n  --mmts-quote-bg: rgba(169, 34, 55, 0.05);\n  --mmts-pill-bg: #e6efe9;\n  --mmts-pill-text: #154d3b;\n  --mmts-reaction-bg: #e7eeea;\n  --mmts-reaction-active-bg: rgba(169, 34, 55, 0.12);\n  --mmts-selection-bg: rgba(23, 92, 70, 0.2);\n  --mmts-selection-text: #10201a;\n  --mmts-scrollbar: rgba(22, 56, 44, 0.28);\n  --mmts-elevation-menu: 0 8px 24px rgba(18, 50, 40, 0.16);\n  --mmts-elevation-modal: 0 18px 48px rgba(18, 50, 40, 0.24);\n\n  --mmts-dock-bg: #123228;\n  --mmts-dock-border: rgba(226, 178, 82, 0.62);\n  --mmts-dock-text: #f2f7f4;\n  --mmts-dock-icon: #f0c36a;\n}\n\n/* Optional Hearth Composer Rim controlled from Winter Studio popover */\nhtml[data-mm-theme-family=\"christmas\"][data-mm-theme-hearth=\"on\"] .AdvancedTextEditor__body {\n  border-top: 2.5px solid #e2b252 !important;\n  box-shadow: 0 -4px 16px rgba(226, 178, 82, 0.22) !important;\n}\n\n/* Subtle ambient frost corners on center channel */\nhtml[data-mm-theme-family=\"christmas\"] #channel_view,\nhtml[data-mm-theme-family=\"christmas\"] .channel-view {\n  background-image:\n    radial-gradient(ellipse at 0% 0%, rgba(186, 230, 253, 0.06), transparent 45%),\n    radial-gradient(ellipse at 100% 100%, rgba(226, 178, 82, 0.05), transparent 45%);\n  background-repeat: no-repeat;\n}\n\n/* Zero-layout-shift snow-cap & frost filigree on message bubbles (never touches [data-abg-fx=\"1\"]) */\nhtml[data-mm-theme-family=\"christmas\"][data-mm-theme-snowcaps=\"on\"] body .post:not(.post--system):not([data-abg-fx=\"1\"]) .post__body,\nhtml[data-mm-theme-family=\"christmas\"][data-mm-theme-snowcaps=\"on\"] body.mm-chat-ui--light-theme .post:not(.post--system):not([data-abg-fx=\"1\"]) .post__body,\nhtml[data-mm-theme-family=\"christmas\"][data-mm-theme-snowcaps=\"on\"] body.mm-chat-ui--dark-theme .post:not(.post--system):not([data-abg-fx=\"1\"]) .post__body {\n  position: relative;\n  background-image: var(--mmts-xmas-flake) !important;\n  background-position: right 8px bottom 6px !important;\n  background-size: 24px 24px !important;\n  background-repeat: no-repeat !important;\n}\n\nhtml[data-mm-theme-family=\"christmas\"][data-mm-theme-snowcaps=\"on\"] body .post.current--user:not(.post--system):not([data-abg-fx=\"1\"]) .post__body,\nhtml[data-mm-theme-family=\"christmas\"][data-mm-theme-snowcaps=\"on\"] body.mm-chat-ui--light-theme .post.current--user:not(.post--system):not([data-abg-fx=\"1\"]) .post__body,\nhtml[data-mm-theme-family=\"christmas\"][data-mm-theme-snowcaps=\"on\"] body.mm-chat-ui--dark-theme .post.current--user:not(.post--system):not([data-abg-fx=\"1\"]) .post__body {\n  background-image: var(--mmts-xmas-star) !important;\n  box-shadow: inset 0 2px 0 rgba(226, 178, 82, 0.34);\n}\n\nhtml[data-mm-theme=\"christmas-light\"][data-mm-theme-snowcaps=\"on\"] body .post.current--user:not(.post--system):not([data-abg-fx=\"1\"]) .post__body,\nhtml[data-mm-theme=\"christmas-light\"][data-mm-theme-snowcaps=\"on\"] body.mm-chat-ui--light-theme .post.current--user:not(.post--system):not([data-abg-fx=\"1\"]) .post__body {\n  box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.88);\n}\n\nhtml[data-mm-theme-family=\"christmas\"][data-mm-theme-snowcaps=\"on\"] body .post:not(.post--system):not([data-abg-fx=\"1\"]) .post__body::before {\n  content: \"\";\n  position: absolute;\n  top: -2px;\n  inset-inline: 10px;\n  height: 8px;\n  pointer-events: none;\n  z-index: 1;\n  background-image: var(--mmts-xmas-snowcap);\n  background-repeat: repeat-x;\n  background-size: 96px 8px;\n  opacity: 0.9;\n  transition: opacity 180ms ease;\n}\n\nhtml[data-mm-theme-family=\"christmas\"][data-mm-theme-snowcaps=\"on\"] body .post:not(.post--system):not([data-abg-fx=\"1\"]):hover .post__body {\n  box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.34), 0 4px 14px rgba(10, 28, 32, 0.16);\n}\n\nhtml[data-mm-theme-family=\"christmas\"][data-mm-theme-snowcaps=\"on\"] body .post:not(.post--system):not([data-abg-fx=\"1\"]):hover .post__body::before {\n  opacity: 1;\n}\n\nhtml[data-mm-theme-family=\"christmas\"][data-mm-theme-motion=\"static\"] body .post:not(.post--system):not([data-abg-fx=\"1\"]) .post__body::before {\n  transition: none !important;\n}\n\nhtml[data-mm-theme-family=\"christmas\"] .date-separator .separator__text {\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.25);\n}\n\n/* Subtle pine-frost surface tint on header */\nhtml[data-mm-theme-family=\"christmas\"] #channel-header::after,\nhtml[data-mm-theme-family=\"christmas\"] .channel-header::after {\n  content: \"\";\n  position: absolute;\n  inset-inline: 0;\n  bottom: 0;\n  height: 2px;\n  pointer-events: none;\n  background: linear-gradient(90deg, transparent, #e2b252 35%, #b8293d 65%, transparent);\n  opacity: 0.45;\n}\n\n/* Fixed SVG Pine & Holly Garland nested over top header edge (pointer-events: none) */\n#mmts-xmas-garland {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  height: 13px;\n  display: flex;\n  flex-wrap: nowrap;\n  overflow: hidden;\n  pointer-events: none;\n  z-index: 25;\n}\n\n#mmts-xmas-garland[hidden] {\n  display: none;\n}\n\n.mmts-garland-tile {\n  flex: 0 0 180px;\n  height: 13px;\n}\n\n/* Glow strictly capped to header fairy lights (purpose: festive garland motif) */\n#mmts-xmas-garland[data-garland-mode=\"twinkle\"] .mmts-garland-bulb {\n  filter: drop-shadow(0 0 4px rgba(248, 210, 122, 0.85));\n  animation: mmts-fairy-twinkle 2.8s ease-in-out infinite alternate;\n}\n\n#mmts-xmas-garland[data-garland-mode=\"twinkle\"] .mmts-garland-bulb--b {\n  animation-delay: 0.7s;\n  animation-duration: 3.3s;\n}\n\n#mmts-xmas-garland[data-garland-mode=\"twinkle\"] .mmts-garland-bulb--c {\n  animation-delay: 1.4s;\n  animation-duration: 2.6s;\n}\n\n#mmts-xmas-garland[data-garland-mode=\"twinkle\"] .mmts-garland-bulb--d {\n  animation-delay: 2.0s;\n  animation-duration: 3.6s;\n}\n\n@keyframes mmts-fairy-twinkle {\n  0% { opacity: 0.45; }\n  100% { opacity: 1; }\n}\n\n/* Fixed full-viewport GPU Snowfall Canvas (below modals/dropdowns) */\n#mmts-xmas-snow {\n  position: fixed;\n  inset: 0;\n  width: 100vw;\n  height: 100vh;\n  pointer-events: none;\n  z-index: 25;\n}\n\n\n/* --- widgets.css --- */\n/* com.vahedi.theme-studio: Chess Clock/Tactics & Winter Studio Docks and Drawers */\n\n.mmts-dock {\n  position: fixed;\n  bottom: 14px;\n  left: 76px;\n  z-index: 26;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-family: VazirmatnNL, \"Open Sans\", system-ui, -apple-system, sans-serif;\n  direction: ltr;\n}\n\n.mmts-dock-btn,\n.mmts-dock-pause {\n  appearance: none;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  min-height: 34px;\n  padding: 6px 12px;\n  border-radius: 999px;\n  border: 1.5px solid var(--mmts-dock-border, rgba(217, 169, 78, 0.56));\n  background: var(--mmts-dock-bg, #1f1915);\n  color: var(--mmts-dock-text, #f4ece0);\n  font: inherit;\n  font-size: 12px;\n  font-weight: 700;\n  cursor: pointer;\n  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.28);\n  transition: transform 140ms ease, border-color 140ms ease, background-color 140ms ease;\n}\n\n.mmts-dock-pause {\n  width: 34px;\n  padding: 0;\n}\n\n.mmts-dock-pause[hidden] {\n  display: none;\n}\n\n.mmts-dock-btn:hover,\n.mmts-dock-pause:hover {\n  transform: translateY(-1px);\n  border-color: var(--mmts-accent, #e2b252);\n}\n\n.mmts-dock-btn:active,\n.mmts-dock-pause:active {\n  transform: translateY(0);\n}\n\n.mmts-dock-btn:focus-visible,\n.mmts-dock-pause:focus-visible,\n.mmts-drawer button:focus-visible {\n  outline: 2px solid var(--mmts-focus-ring, #e5b963) !important;\n  outline-offset: 2px;\n}\n\n.mmts-dock-icon {\n  display: inline-flex;\n  align-items: center;\n  color: var(--mmts-dock-icon, #f0c36a);\n}\n\n.mmts-dock-label {\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n\n.mmts-dock-count {\n  padding: 1px 6px;\n  border-radius: 999px;\n  font-size: 10.5px;\n  font-variant-numeric: tabular-nums;\n  background: var(--mmts-button-bg, #d9a94e);\n  color: var(--mmts-button-text, #16120b);\n}\n\n.mmts-dock-count[hidden] {\n  display: none;\n}\n\n.mmts-dock-btn.is-clock-running {\n  border-color: var(--mmts-online, #3da374);\n}\n\n/* Floating Drawer / Popover (single frosted surface within glass dose cap) */\n.mmts-drawer {\n  position: fixed;\n  bottom: 58px;\n  left: 76px;\n  z-index: 30;\n  width: min(356px, calc(100vw - 24px));\n  max-height: calc(100vh - 84px);\n  overflow-y: auto;\n  border-radius: 12px;\n  border: 1px solid var(--mmts-border-strong, rgba(217, 169, 78, 0.38));\n  background: var(--mmts-surface-raised, #1e2026);\n  color: var(--mmts-text, #ede6d8);\n  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.42);\n  font-family: VazirmatnNL, \"Open Sans\", system-ui, -apple-system, sans-serif;\n  direction: ltr;\n}\n\n.mmts-drawer[hidden] {\n  display: none;\n}\n\n.mmts-drawer__header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 11px 12px;\n  border-bottom: 1px solid var(--mmts-border-soft, rgba(255, 255, 255, 0.12));\n}\n\n.mmts-drawer__title {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  font-size: 13.5px;\n  font-weight: 700;\n  color: var(--mmts-text);\n}\n\n.mmts-drawer__glyph {\n  display: inline-flex;\n  align-items: center;\n  color: var(--mmts-link);\n}\n\n.mmts-icon-btn {\n  appearance: none;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 32px;\n  height: 32px;\n  border-radius: 6px;\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--mmts-text-muted);\n  cursor: pointer;\n}\n\n.mmts-icon-btn:hover {\n  background: var(--mmts-reaction-bg);\n  color: var(--mmts-text);\n}\n\n.mmts-tabs {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 4px;\n  padding: 8px 12px 0;\n}\n\n.mmts-tabs--4 {\n  grid-template-columns: repeat(4, 1fr);\n}\n\n.mmts-tab {\n  appearance: none;\n  min-height: 32px;\n  padding: 5px 8px;\n  border-radius: 7px;\n  border: 1px solid var(--mmts-border-soft);\n  background: transparent;\n  color: var(--mmts-text-muted);\n  font: inherit;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n}\n\n.mmts-tab.is-active {\n  background: var(--mmts-reaction-bg);\n  border-color: var(--mmts-accent);\n  color: var(--mmts-text);\n  font-weight: 700;\n}\n\n.mmts-drawer__body {\n  padding: 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n/* Chess Puzzle Metadata & 8x8 Board */\n.mmts-puzzle-meta {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.mmts-puzzle-title {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--mmts-text);\n}\n\n.mmts-puzzle-sub {\n  font-size: 11.5px;\n  color: var(--mmts-text-muted);\n}\n\n.mmts-turn-tag {\n  padding: 2px 8px;\n  border-radius: 6px;\n  font-size: 11px;\n  font-weight: 700;\n  border: 1px solid var(--mmts-border-strong);\n  background: var(--mmts-reaction-bg);\n  color: var(--mmts-text);\n  white-space: nowrap;\n}\n\n.mmts-board {\n  display: grid;\n  grid-template-columns: repeat(8, 1fr);\n  width: 100%;\n  aspect-ratio: 1 / 1;\n  border: 2px solid var(--mmts-border-strong);\n  border-radius: 6px;\n  overflow: visible;\n}\n\n.mmts-board .mmts-sq:first-child { border-top-left-radius: 4px; }\n.mmts-board .mmts-sq:nth-child(8) { border-top-right-radius: 4px; }\n.mmts-board .mmts-sq:nth-child(57) { border-bottom-left-radius: 4px; }\n.mmts-board .mmts-sq:last-child { border-bottom-right-radius: 4px; }\n\n.mmts-sq {\n  appearance: none;\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0;\n  margin: 0;\n  border: 0;\n  border-radius: 0;\n  aspect-ratio: 1 / 1;\n  cursor: pointer;\n}\n\n.mmts-sq:focus-visible {\n  z-index: 3;\n  outline: none !important;\n  box-shadow:\n    inset 0 0 0 2px #0f0f0f,\n    inset 0 0 0 4px #ffffff !important;\n}\n\n.mmts-sq.is-light {\n  background: var(--mmts-sq-light, #e7d7b8);\n}\n\n.mmts-sq.is-dark {\n  background: var(--mmts-sq-dark, #7d5b3e);\n}\n\n/* Dual-stroke inset rings guarantee >= 3:1 contrast on both light and dark squares */\n.mmts-sq.is-selected {\n  box-shadow:\n    inset 0 0 0 2px #1a1408,\n    inset 0 0 0 5px #facc15;\n}\n\n.mmts-sq.is-hint {\n  box-shadow:\n    inset 0 0 0 2px #082f49,\n    inset 0 0 0 5px #38bdf8;\n}\n\n.mmts-sq.is-solved-target {\n  box-shadow:\n    inset 0 0 0 2px #052e16,\n    inset 0 0 0 5px #22c55e;\n}\n\n.mmts-sq.is-last-from,\n.mmts-sq.is-last-to {\n  box-shadow: inset 0 0 0 99px rgba(250, 204, 21, 0.24);\n}\n\n.mmts-sq.is-in-check {\n  box-shadow:\n    inset 0 0 0 2px #7f1d1d,\n    inset 0 0 0 5px #fecaca;\n}\n\n.mmts-sq.is-vision-hit {\n  box-shadow:\n    inset 0 0 0 2px #052e16,\n    inset 0 0 0 5px #22c55e;\n}\n\n.mmts-sq.is-vision-miss {\n  box-shadow:\n    inset 0 0 0 2px #7f1d1d,\n    inset 0 0 0 5px #f87171;\n}\n\n/* High-contrast legal move dots & capture rings (>= 4.2:1 on both light & dark squares) */\n.mmts-sq.is-legal-dot::after {\n  content: \"\";\n  position: absolute;\n  width: 28%;\n  height: 28%;\n  border-radius: 50%;\n  pointer-events: none;\n  z-index: 2;\n}\n\n.mmts-sq.is-light.is-legal-dot::after {\n  background: #1f5a42;\n}\n\n.mmts-sq.is-dark.is-legal-dot::after {\n  background: #f5e6c4;\n}\n\n.mmts-sq.is-legal-capture::after {\n  content: \"\";\n  position: absolute;\n  inset: 6%;\n  border-radius: 50%;\n  pointer-events: none;\n  z-index: 2;\n}\n\n.mmts-sq.is-light.is-legal-capture::after {\n  border: 3px solid #1f5a42;\n}\n\n.mmts-sq.is-dark.is-legal-capture::after {\n  border: 3px solid #f5e6c4;\n}\n\n.mmts-play-side-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.mmts-seg-row--compact {\n  flex: 1;\n}\n\n.mmts-seg-row--compact .mmts-seg-btn {\n  padding: 4px 6px;\n  font-size: 11.5px;\n}\n\n.mmts-captured-bar {\n  font-size: 11.5px;\n  font-weight: 600;\n  color: var(--mmts-text-muted);\n  white-space: nowrap;\n  font-variant-numeric: tabular-nums;\n}\n\n.mmts-moves-strip {\n  font-size: 11.5px;\n  line-height: 1.4;\n  padding: 6px 8px;\n  border-radius: 6px;\n  border: 1px solid var(--mmts-border-soft);\n  background: var(--mmts-composer-bg);\n  color: var(--mmts-text-muted);\n  max-height: 44px;\n  overflow-y: auto;\n  font-variant-numeric: tabular-nums;\n}\n\n.mmts-vision-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 8px 10px;\n  border-radius: 8px;\n  border: 1px solid var(--mmts-border-strong);\n  background: var(--mmts-reaction-bg);\n}\n\n.mmts-vision-target {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--mmts-text);\n}\n\n.mmts-vision-meta {\n  display: flex;\n  gap: 8px;\n  font-size: 11.5px;\n  font-weight: 700;\n  color: var(--mmts-text-muted);\n  font-variant-numeric: tabular-nums;\n}\n\n.mmts-blitz-stack {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.mmts-blitz-pad {\n  appearance: none;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  width: 100%;\n  min-height: 76px;\n  padding: 12px;\n  border-radius: 10px;\n  border: 1.5px solid var(--mmts-border-strong);\n  background: var(--mmts-reaction-bg);\n  color: var(--mmts-text);\n  font: inherit;\n  cursor: pointer;\n}\n\n.mmts-blitz-pad.is-active {\n  border-color: var(--mmts-accent);\n  box-shadow: 0 0 0 2px rgba(var(--mmts-focus-ring-rgb), 0.3);\n}\n\n.mmts-blitz-pad.is-flagged {\n  border-color: var(--mmts-error);\n}\n\n.mmts-blitz-meta {\n  display: flex;\n  justify-content: space-between;\n  width: 100%;\n  font-size: 11.5px;\n  font-weight: 700;\n  color: var(--mmts-text-muted);\n}\n\n.mmts-blitz-time {\n  font-size: 32px;\n  font-weight: 700;\n  line-height: 1.1;\n  font-variant-numeric: tabular-nums;\n}\n\n.mmts-sq-rank,\n.mmts-sq-file {\n  position: absolute;\n  font-size: 8.5px;\n  font-weight: 700;\n  line-height: 1;\n  pointer-events: none;\n}\n\n.mmts-sq-rank {\n  top: 2px;\n  left: 3px;\n}\n\n.mmts-sq-file {\n  bottom: 2px;\n  right: 3px;\n}\n\n.mmts-sq.is-light .mmts-sq-rank,\n.mmts-sq.is-light .mmts-sq-file {\n  color: var(--mmts-sq-coord-light, #5c4129);\n}\n\n.mmts-sq.is-dark .mmts-sq-rank,\n.mmts-sq.is-dark .mmts-sq-file {\n  color: var(--mmts-sq-coord-dark, #f0e2c6);\n}\n\n.mmts-chess-piece {\n  width: 82%;\n  height: 82%;\n  pointer-events: none;\n}\n\n/* Status banner */\n.mmts-status {\n  font-size: 12px;\n  line-height: 1.45;\n  padding: 7px 9px;\n  border-radius: 7px;\n  border: 1px solid var(--mmts-border-soft);\n  background: var(--mmts-reaction-bg);\n  color: var(--mmts-text);\n}\n\n.mmts-status--success {\n  border-color: #2f9e6f;\n}\n\n.mmts-status--error {\n  border-color: var(--mmts-error);\n}\n\n/* Focus Clock */\n.mmts-clock-face {\n  text-align: center;\n  padding: 16px 12px;\n  border-radius: 10px;\n  border: 1px solid var(--mmts-border-strong);\n  background: var(--mmts-reaction-bg);\n}\n\n.mmts-clock-label {\n  font-size: 11.5px;\n  font-weight: 700;\n  color: var(--mmts-text-muted);\n}\n\n.mmts-clock-readout {\n  margin: 6px 0;\n  font-size: 38px;\n  font-weight: 700;\n  line-height: 1.1;\n  font-variant-numeric: tabular-nums;\n  color: var(--mmts-text);\n}\n\n.mmts-clock-sub {\n  font-size: 11.5px;\n  color: var(--mmts-text-muted);\n}\n\n/* Shared widget controls */\n.mmts-countdown-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 8px;\n}\n\n.mmts-countdown-card {\n  padding: 10px;\n  border-radius: 8px;\n  border: 1px solid var(--mmts-border-soft);\n  background: var(--mmts-reaction-bg);\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n}\n\n.mmts-countdown-label {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--mmts-text-muted);\n}\n\n.mmts-countdown-val {\n  font-size: 16px;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n  color: var(--mmts-text);\n}\n\n.mmts-field {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n\n.mmts-field-label {\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--mmts-text);\n}\n\n.mmts-field-note {\n  font-size: 11px;\n  color: var(--mmts-text-muted);\n}\n\n.mmts-seg-row {\n  display: flex;\n  gap: 5px;\n}\n\n.mmts-seg-btn {\n  flex: 1;\n  appearance: none;\n  min-height: 32px;\n  padding: 5px 8px;\n  border-radius: 7px;\n  border: 1px solid var(--mmts-border-soft);\n  background: transparent;\n  color: var(--mmts-text);\n  font: inherit;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n}\n\n.mmts-seg-btn.is-active {\n  background: var(--mmts-button-bg);\n  color: var(--mmts-button-text);\n  border-color: var(--mmts-button-bg);\n  font-weight: 700;\n}\n\n.mmts-seg-btn:disabled,\n.mmts-btn:disabled {\n  opacity: 0.48;\n  cursor: not-allowed;\n}\n\n.mmts-switch-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 6px 0;\n}\n\n.mmts-switch {\n  appearance: none;\n  position: relative;\n  width: 42px;\n  height: 24px;\n  border-radius: 999px;\n  border: 1px solid var(--mmts-input-border);\n  background: var(--mmts-reaction-bg);\n  padding: 0;\n  cursor: pointer;\n}\n\n.mmts-switch.is-on {\n  background: var(--mmts-button-bg);\n  border-color: var(--mmts-button-bg);\n}\n\n.mmts-switch-knob {\n  position: absolute;\n  top: 2px;\n  left: 2px;\n  width: 18px;\n  height: 18px;\n  border-radius: 50%;\n  background: var(--mmts-text);\n  transition: transform 140ms ease;\n}\n\n.mmts-switch.is-on .mmts-switch-knob {\n  background: var(--mmts-button-text);\n  transform: translateX(18px);\n}\n\n.mmts-btn-row {\n  display: flex;\n  gap: 6px;\n}\n\n.mmts-btn {\n  flex: 1;\n  appearance: none;\n  min-height: 34px;\n  padding: 6px 10px;\n  border-radius: 7px;\n  border: 1px solid var(--mmts-border-strong);\n  background: transparent;\n  color: var(--mmts-text);\n  font: inherit;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n}\n\n.mmts-btn:hover:not(:disabled) {\n  background: var(--mmts-reaction-bg);\n}\n\n.mmts-btn--primary {\n  background: var(--mmts-button-bg);\n  color: var(--mmts-button-text);\n  border-color: var(--mmts-button-bg);\n  font-weight: 700;\n}\n\n.mmts-btn--primary:hover:not(:disabled) {\n  background: var(--mmts-button-hover);\n}\n\n/* Mobile docking and 44px tap targets */\n@media (max-width: 768px) {\n  .mmts-dock {\n    left: auto;\n    right: 12px;\n    bottom: 74px;\n  }\n\n  .mmts-dock-btn,\n  .mmts-dock-pause,\n  .mmts-icon-btn,\n  .mmts-tab,\n  .mmts-seg-btn,\n  .mmts-btn {\n    min-height: 44px;\n  }\n\n  .mmts-dock-pause,\n  .mmts-icon-btn {\n    min-width: 44px;\n  }\n\n  .mmts-switch-row {\n    min-height: 44px;\n  }\n\n  .mmts-switch::after {\n    content: \"\";\n    position: absolute;\n    inset: -10px -4px;\n  }\n\n  .mmts-drawer {\n    left: 4px;\n    right: 4px;\n    bottom: 122px;\n    width: auto;\n    max-height: calc(100vh - 132px);\n    max-height: calc(100dvh - 132px);\n  }\n\n  .mmts-drawer__header {\n    padding: 8px 10px;\n  }\n\n  .mmts-drawer__body {\n    padding: 8px;\n    gap: 6px;\n  }\n\n  .mmts-board {\n    border-width: 1px;\n    max-width: 312px;\n    margin: 0 auto;\n  }\n\n  .mmts-moves-strip {\n    padding: 4px 7px;\n    max-height: 36px;\n  }\n\n  .mmts-status {\n    padding: 5px 8px;\n  }\n}\n\n/* Respect reduced motion globally */\n@media (prefers-reduced-motion: reduce) {\n  html[data-mm-theme-family=\"chess\"] #channel-header::after,\n  #mmts-xmas-garland .mmts-garland-bulb {\n    animation: none !important;\n  }\n  .mmts-dock-btn,\n  .mmts-dock-pause,\n  .mmts-switch-knob {\n    transition: none !important;\n  }\n}\n";
// --- config.js ---
const PLUGIN_ID = "com.vahedi.theme-studio";
const USER_SETTINGS_PREF_CATEGORY = `pp_${PLUGIN_ID}`.slice(0, 32);
const THEME_PREF_NAME = "theme_preset";
const MOTION_PREF_NAME = "ambient_motion";
const STYLE_ELEMENT_ID = "mm-theme-studio-styles";
const CHESS_SOLVED_STORAGE_KEY = "mmts_chess_solved_v1";
const CHESS_STATS_STORAGE_KEY = "mmts_chess_stats_v1";
const CHESS_VISION_BEST_STORAGE_KEY = "mmts_chess_vision_best_v1";
const XMAS_PREFS_STORAGE_KEY = "mmts_xmas_prefs_v1";
const THEME_PRESETS = {
  DEFAULT: "default",
  CHESS_DARK: "chess-dark",
  CHESS_LIGHT: "chess-light",
  CHRISTMAS_DARK: "christmas-dark",
  CHRISTMAS_LIGHT: "christmas-light",
};
const MOTION_MODES = {
  FULL: "full",
  STATIC: "static",
};
const THEME_REGISTRY = {
  [THEME_PRESETS.CHESS_DARK]: {
    id: THEME_PRESETS.CHESS_DARK,
    family: "chess",
    polarity: "dark",
    label: "Chess: Grandmaster Obsidian (Dark)",
    shortLabel: "Chess Dark",
    description:
      "Ebony canvas, walnut sidebar, baize green self messages, brass accents, plus Play vs Bot, 50 Mate-in-1 tactics, Vision Drill, and Focus/Blitz Clock.",
    appContentBg: "#121316",
    palette: {
      canvas: "#121316",
      surface: "#181A1F",
      sidebar: "#191411",
      bubbleOther: "#1D1F24",
      bubbleSelf: "#1A3027",
      text: "#EDE6D8",
      textMuted: "#B5AC9B",
      textSelf: "#F2EFE8",
      link: "#E5B963",
      linkSelf: "#F0CA7A",
      sidebarText: "#E9E0D0",
      sidebarMuted: "#B5A693",
      buttonBg: "#D9A94E",
      buttonText: "#16120B",
      unreadBg: "#E0B35A",
      unreadText: "#16120B",
      urgentBg: "#B42336",
      focusRing: "#E5B963",
      inputBorder: "#7A7060",
    },
  },
  [THEME_PRESETS.CHESS_LIGHT]: {
    id: THEME_PRESETS.CHESS_LIGHT,
    family: "chess",
    polarity: "light",
    label: "Chess: Ivory Tournament Salon (Light)",
    shortLabel: "Chess Light",
    description:
      "Warm ivory parchment, espresso walnut sidebar, sage baize self messages, emerald and brass accents, plus Play vs Bot, 50 Mate-in-1 tactics, Vision Drill, and Focus/Blitz Clock.",
    appContentBg: "#F7F2E7",
    palette: {
      canvas: "#F7F2E7",
      surface: "#FAF7F0",
      sidebar: "#241B15",
      bubbleOther: "#EFE8DA",
      bubbleSelf: "#E1ECE4",
      text: "#1F1A14",
      textMuted: "#594F42",
      textSelf: "#17261E",
      link: "#7D5410",
      linkSelf: "#6B470C",
      sidebarText: "#F4ECE0",
      sidebarMuted: "#C4B49F",
      buttonBg: "#1F5A42",
      buttonText: "#FBF8F1",
      unreadBg: "#D9A94E",
      unreadText: "#1A140B",
      urgentBg: "#A92237",
      focusRing: "#1F5A42",
      inputBorder: "#786B59",
    },
  },
  [THEME_PRESETS.CHRISTMAS_DARK]: {
    id: THEME_PRESETS.CHRISTMAS_DARK,
    family: "christmas",
    polarity: "dark",
    label: "Christmas: Midnight Pine & Hearth (Dark)",
    shortLabel: "Christmas Dark",
    description:
      "Winter-night slate, evergreen sidebar, pine self messages, candlelight gold and cranberry accents, plus snow-frosted messages, snowfall, pine garland, and countdown.",
    appContentBg: "#0F181A",
    palette: {
      canvas: "#0F181A",
      surface: "#142023",
      sidebar: "#0D211B",
      bubbleOther: "#172427",
      bubbleSelf: "#183329",
      text: "#EEF3F0",
      textMuted: "#A8BBB8",
      textSelf: "#F1F7F3",
      link: "#F0C36A",
      linkSelf: "#F4CE7E",
      sidebarText: "#ECF3EE",
      sidebarMuted: "#A4BFB3",
      buttonBg: "#E2B252",
      buttonText: "#181209",
      unreadBg: "#B8293D",
      unreadText: "#FFFFFF",
      urgentBg: "#B42336",
      focusRing: "#F0C36A",
      inputBorder: "#5F7A77",
    },
  },
  [THEME_PRESETS.CHRISTMAS_LIGHT]: {
    id: THEME_PRESETS.CHRISTMAS_LIGHT,
    family: "christmas",
    polarity: "light",
    label: "Christmas: Frosted Chalet Morning (Light)",
    shortLabel: "Christmas Light",
    description:
      "Snow-linen canvas, alpine spruce sidebar, frosted-pine self messages, cranberry and hearth gold accents, plus snow-frosted messages, snowfall, garland, and countdown.",
    appContentBg: "#F5F8F6",
    palette: {
      canvas: "#F5F8F6",
      surface: "#FFFFFF",
      sidebar: "#123228",
      bubbleOther: "#EBF1EE",
      bubbleSelf: "#DCECE5",
      text: "#162420",
      textMuted: "#485E57",
      textSelf: "#12261F",
      link: "#A61F34",
      linkSelf: "#155742",
      sidebarText: "#F2F7F4",
      sidebarMuted: "#B2CEC3",
      buttonBg: "#A92237",
      buttonText: "#FFFFFF",
      unreadBg: "#E2B252",
      unreadText: "#1C1407",
      urgentBg: "#A92237",
      focusRing: "#175C46",
      inputBorder: "#647B73",
    },
  },
};
const THEME_OPTION_ORDER = [
  THEME_PRESETS.DEFAULT,
  THEME_PRESETS.CHESS_DARK,
  THEME_PRESETS.CHESS_LIGHT,
  THEME_PRESETS.CHRISTMAS_DARK,
  THEME_PRESETS.CHRISTMAS_LIGHT,
];
const VALID_THEME_PRESETS = new Set(THEME_OPTION_ORDER);
const VALID_MOTION_MODES = new Set([MOTION_MODES.FULL, MOTION_MODES.STATIC]);


// --- resolver.js ---
function readPrefValue(state, prefName) {
  const prefKey = `${USER_SETTINGS_PREF_CATEGORY}--${prefName}`;
  const raw = state?.entities?.preferences?.myPreferences?.[prefKey]?.value;
  return typeof raw === "string" ? raw.trim().toLowerCase() : null;
}
function resolveThemePreset(state, overridePreset = null) {
  if (typeof overridePreset === "string") {
    const normalized = overridePreset.trim().toLowerCase();
    if (VALID_THEME_PRESETS.has(normalized)) {
      return normalized;
    }
  }
  const raw = readPrefValue(state, THEME_PREF_NAME);
  if (raw && VALID_THEME_PRESETS.has(raw)) {
    return raw;
  }
  return THEME_PRESETS.DEFAULT;
}
function resolveAmbientMotion(
  state,
  prefersReducedMotion = false,
  overrideMotion = null,
) {
  if (prefersReducedMotion) {
    return MOTION_MODES.STATIC;
  }
  if (typeof overrideMotion === "string") {
    const normalized = overrideMotion.trim().toLowerCase();
    if (VALID_MOTION_MODES.has(normalized)) {
      return normalized;
    }
  }
  const raw = readPrefValue(state, MOTION_PREF_NAME);
  if (raw && VALID_MOTION_MODES.has(raw)) {
    return raw;
  }
  return MOTION_MODES.FULL;
}
function resolveThemeConfig(
  state,
  { overridePreset = null, overrideMotion = null, prefersReducedMotion = false } = {},
) {
  const preset = resolveThemePreset(state, overridePreset);
  const rawMotion =
    typeof overrideMotion === "string" && VALID_MOTION_MODES.has(overrideMotion.trim().toLowerCase())
      ? overrideMotion.trim().toLowerCase()
      : readPrefValue(state, MOTION_PREF_NAME);
  const motion = rawMotion && VALID_MOTION_MODES.has(rawMotion) ? rawMotion : MOTION_MODES.FULL;
  const effectiveMotion = resolveAmbientMotion(state, prefersReducedMotion, overrideMotion);
  const entry = preset === THEME_PRESETS.DEFAULT ? null : THEME_REGISTRY[preset] || null;
  return {
    preset: entry ? preset : THEME_PRESETS.DEFAULT,
    motion,
    effectiveMotion,
    entry,
  };
}


// --- chess-puzzles.js ---
// 50 verified unique Mate-in-1 tactical positions with pure move/checkmate validation and Staunton SVGs.
const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"];
const CHESS_PUZZLES = [
  {
    id: "back-rank-white",
    title: "Back-Rank Corridor",
    motif: "Back-rank mate",
    turn: "w",
    fen: "6k1/5ppp/8/8/8/8/5PPP/3R2K1",
    from: "d1",
    to: "d8",
    san: "Rd8#",
    hint: "Use the open d-file to trap the king behind its own pawns.",
  },
  {
    id: "opera-finale",
    title: "Morphy's Opera Finale",
    motif: "Bishop-supported rook mate",
    turn: "w",
    fen: "1n2kb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2KR4",
    from: "d1",
    to: "d8",
    san: "Rd8#",
    hint: "The dark-squared bishop on g5 already guards the landing square.",
  },
  {
    id: "arabian-mate",
    title: "Arabian Corner",
    motif: "Rook and knight coordination",
    turn: "w",
    fen: "7k/R7/5N2/8/8/8/8/6K1",
    from: "a7",
    to: "h7",
    san: "Rh7#",
    hint: "The knight on f6 defends h7 and cuts off the g8 escape square.",
  },
  {
    id: "smothered-mate",
    title: "Philidor's Smothered Mate",
    motif: "Smothered knight mate",
    turn: "w",
    fen: "6rk/6pp/8/4N3/8/8/8/6K1",
    from: "e5",
    to: "f7",
    san: "Nf7#",
    hint: "The black king is completely boxed in by its own rook and pawns.",
  },
  {
    id: "anastasia-mate",
    title: "Anastasia's Mate",
    motif: "Knight cages king on the edge",
    turn: "w",
    fen: "6r1/4N1pk/8/8/8/4R3/8/6K1",
    from: "e3",
    to: "h3",
    san: "Rh3#",
    hint: "Slide the rook to the h-file while the knight covers g8 and g6.",
  },
  {
    id: "bodens-mate",
    title: "Boden's Criss-Cross",
    motif: "Twin bishop diagonal mate",
    turn: "w",
    fen: "2kr4/p2p4/8/8/5B2/8/4B3/6K1",
    from: "e2",
    to: "a6",
    san: "Ba6#",
    hint: "Swing the light-squared bishop along the outer diagonal.",
  },
  {
    id: "epaulette-mate",
    title: "Epaulette Mate",
    motif: "Rooks block king flanks",
    turn: "w",
    fen: "3rkr2/8/8/8/8/1Q6/8/6K1",
    from: "b3",
    to: "e6",
    san: "Qe6#",
    hint: "Both black rooks block their own king's lateral escapes.",
  },
  {
    id: "scholars-mate",
    title: "Scholar's Strike",
    motif: "Queen and bishop attack f7",
    turn: "w",
    fen: "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR",
    from: "h5",
    to: "f7",
    san: "Qxf7#",
    hint: "Target the weakest square around the uncastled black king.",
  },
  {
    id: "damiano-mate",
    title: "Damiano's Mate",
    motif: "Pawn-supported queen mate",
    turn: "w",
    fen: "5r1k/7p/6P1/8/8/7Q/8/6K1",
    from: "h3",
    to: "h7",
    san: "Qxh7#",
    hint: "Your g6 pawn defends the decisive check on the h-file.",
  },
  {
    id: "battery-mate",
    title: "Long-Diagonal Battery",
    motif: "Bishop and queen battery",
    turn: "w",
    fen: "r5k1/5ppp/8/8/8/6Q1/1B6/6K1",
    from: "g3",
    to: "g7",
    san: "Qxg7#",
    hint: "Follow the diagonal laser drawn by your bishop on b2.",
  },
  {
    id: "fools-mate",
    title: "Fool's Mate",
    motif: "Exposed e1-h4 diagonal",
    turn: "b",
    fen: "rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR",
    from: "d8",
    to: "h4",
    san: "Qh4#",
    hint: "Punish the weakened kingside diagonal with the queen.",
  },
  {
    id: "back-rank-black",
    title: "Shadow Back Rank",
    motif: "Black rook corridor mate",
    turn: "b",
    fen: "3r2k1/5ppp/8/8/8/8/5PPP/6K1",
    from: "d8",
    to: "d1",
    san: "Rd1#",
    hint: "Drive the rook down the d-file to mate on the first rank.",
  },
  {
    id: "lolli-mate",
    title: "Lolli's Pawn Wedge",
    motif: "Pawn-supported queen mate",
    turn: "w",
    fen: "5rk1/5p1p/5PpQ/8/8/8/5PPP/6K1",
    from: "h6",
    to: "g7",
    san: "Qg7#",
    hint: "Your f6 pawn seals the escape squares so the queen mates on g7.",
  },
  {
    id: "legals-mate",
    title: "Legal's Trap Finale",
    motif: "Twin knights and bishop net",
    turn: "w",
    fen: "rn1q1b1r/ppp1kBpp/3p4/4N3/4P3/2N5/PPP2PPP/R3K2R",
    from: "c3",
    to: "d5",
    san: "Nd5#",
    hint: "Bring the c3 knight into the center to seal every flight square.",
  },
  {
    id: "swallows-tail",
    title: "Swallow's Tail",
    motif: "Rooks block diagonal escapes",
    turn: "w",
    fen: "3r1r2/4k3/8/5P2/2Q5/8/5PPP/6K1",
    from: "c4",
    to: "e6",
    san: "Qe6#",
    hint: "Deliver check right in front of the king, guarded by your f5 pawn.",
  },
  {
    id: "morphy-corner-black",
    title: "Corner Pin Mate",
    motif: "Black bishop and rook net",
    turn: "b",
    fen: "6k1/5ppp/8/8/3b4/8/r4PPP/7K",
    from: "a2",
    to: "a1",
    san: "Ra1#",
    hint: "Your dark-squared bishop controls the corner diagonal while the rook strikes rank 1.",
  },
  {
    id: "black-arabian",
    title: "Midnight Arabian",
    motif: "Black rook and knight mate",
    turn: "b",
    fen: "6k1/8/8/8/8/5n2/r7/7K",
    from: "a2",
    to: "h2",
    san: "Rh2#",
    hint: "Your knight on f3 guards h2 and cuts off the g1 escape square.",
  },
  {
    id: "smother-black",
    title: "Shadow Smother",
    motif: "Black smothered knight mate",
    turn: "b",
    fen: "6k1/5ppp/8/8/4n3/8/6PP/6RK",
    from: "e4",
    to: "f2",
    san: "Nf2#",
    hint: "Leap to f2 while white's own rook and pawns box in the king.",
  },
  {
    id: "bishop-sniper-w",
    title: "Long-Diagonal Sniper",
    motif: "Knight seals escape for bishop mate",
    turn: "w",
    fen: "6bk/7p/8/5N2/8/8/3B1PPP/6K1",
    from: "d2",
    to: "c3",
    san: "Bc3#",
    hint: "Swing the bishop to c3 along the a1-h8 diagonal.",
  },
  {
    id: "bishop-sniper-b",
    title: "Midnight Sniper",
    motif: "Black bishop and knight diagonal mate",
    turn: "b",
    fen: "6k1/3b1ppp/8/8/5n2/8/7P/6BK",
    from: "d7",
    to: "c6",
    san: "Bc6#",
    hint: "Place the dark-squared bishop on the a8-h1 diagonal.",
  },
  {
    id: "pawn-mate-g7-w",
    title: "Humble Pawn Crown",
    motif: "Pawn delivers checkmate",
    turn: "w",
    fen: "6bk/5p1p/5PP1/8/8/8/5PPP/6K1",
    from: "g6",
    to: "g7",
    san: "g7#",
    hint: "Push the g-pawn forward to checkmate the trapped king.",
  },
  {
    id: "pawn-mate-g2-b",
    title: "Ebony Pawn Dagger",
    motif: "Black pawn delivers checkmate",
    turn: "b",
    fen: "6k1/5ppp/8/8/8/5pp1/5P1P/6BK",
    from: "g3",
    to: "g2",
    san: "g2#",
    hint: "Advance the g-pawn supported by your f3 pawn.",
  },
  {
    id: "knight-pin-g6-w",
    title: "Pinned-Pawn Knight",
    motif: "h-file pin enables knight mate",
    turn: "w",
    fen: "5rbk/6pp/8/4N3/8/8/5PP1/6KR",
    from: "e5",
    to: "g6",
    san: "Ng6#",
    hint: "The h7 pawn is pinned by your rook on h1.",
  },
  {
    id: "knight-pin-g3-b",
    title: "Shadow Pin Leap",
    motif: "Black h-file pin enables knight mate",
    turn: "b",
    fen: "6kr/5pp1/8/8/4n3/8/6PP/5RBK",
    from: "e4",
    to: "g3",
    san: "Ng3#",
    hint: "White's h2 pawn is pinned to the king by your rook on h8.",
  },
  {
    id: "knight-smother-queenside-w",
    title: "West Smother",
    motif: "Queenside smothered knight mate",
    turn: "w",
    fen: "kr6/pp6/8/1N6/8/8/5PPP/6K1",
    from: "b5",
    to: "c7",
    san: "Nc7#",
    hint: "The king on a8 is boxed in by its own rook and pawns.",
  },
  {
    id: "knight-smother-queenside-b",
    title: "Queenside Cage",
    motif: "Black smothered knight mate",
    turn: "b",
    fen: "6k1/5ppp/8/8/1n6/8/PP6/KR6",
    from: "b4",
    to: "c2",
    san: "Nc2#",
    hint: "Leap into c2 while white's rook and pawns trap the king.",
  },
  {
    id: "royal-corridor-e1",
    title: "Knight-Caged Rook",
    motif: "Knight seals flights for rook mate",
    turn: "w",
    fen: "3rkr2/3p1ppp/8/3N4/8/8/5PPP/3R2K1",
    from: "d1",
    to: "e1",
    san: "Re1#",
    hint: "Your d5 knight guards c7 and f6; swing the rook to the e-file.",
  },
  {
    id: "forked-crown-d7",
    title: "Crowned Pin Strike",
    motif: "Knight backs rook capture on d7",
    turn: "w",
    fen: "2rkr3/3p1ppp/8/2N5/8/8/5PPP/3R2K1",
    from: "d1",
    to: "d7",
    san: "Rxd7#",
    hint: "Capture on d7 while your knight on c5 defends the rook.",
  },
  {
    id: "queen-knight-h7",
    title: "Knight-Guarded h7",
    motif: "Queen and knight kingside strike",
    turn: "w",
    fen: "r1bq1rk1/ppp2ppp/2n5/4p1N1/2B5/7Q/PPP2PPP/R3K2R",
    from: "h3",
    to: "h7",
    san: "Qxh7#",
    hint: "Your knight on g5 guards the h7 landing square.",
  },
  {
    id: "queen-knight-h2-b",
    title: "Midnight Kiss",
    motif: "Black queen and knight mate",
    turn: "b",
    fen: "r4rk1/ppp2ppp/8/8/6n1/7q/PPP2PPP/R2Q1RK1",
    from: "h3",
    to: "h2",
    san: "Qxh2#",
    hint: "Your knight on g4 guards h2 against capture.",
  },
  {
    id: "bishop-queen-h7",
    title: "Catalan Laser",
    motif: "Bishop-backed queen on h7",
    turn: "w",
    fen: "r1bq1rk1/ppp2ppp/2np4/4p3/8/3B3Q/PPP2PPP/R4RK1",
    from: "h3",
    to: "h7",
    san: "Qxh7#",
    hint: "Follow the diagonal laser from your bishop on d3.",
  },
  {
    id: "bishop-queen-h2-b2",
    title: "Crimson Diagonal",
    motif: "Black bishop backs queen on h2",
    turn: "b",
    fen: "r4rk1/ppp2ppp/3b4/8/8/7q/PPP2PPP/R2Q1RK1",
    from: "h3",
    to: "h2",
    san: "Qxh2#",
    hint: "Your bishop on d6 covers h2 along the diagonal.",
  },
  {
    id: "bishop-queen-g2-b",
    title: "Long Diagonal Snare",
    motif: "Black bishop on b7 supports g2",
    turn: "b",
    fen: "r4rk1/pbp2ppp/8/8/8/6q1/PPP2PPP/R2Q1RK1",
    from: "g3",
    to: "g2",
    san: "Qxg2#",
    hint: "Follow the b7 bishop's line straight into g2.",
  },
  {
    id: "back-rank-double-rook",
    title: "Alekhine's Corridor",
    motif: "Doubled rooks smash back rank",
    turn: "w",
    fen: "3r2k1/5ppp/8/8/8/8/3R1PPP/3R2K1",
    from: "d2",
    to: "d8",
    san: "Rxd8#",
    hint: "Capture the sole back-rank defender with your lead rook.",
  },
  {
    id: "back-rank-queen-rook",
    title: "Queen Battery Corridor",
    motif: "Rook-backed queen takes back rank",
    turn: "w",
    fen: "4r1k1/5ppp/8/8/8/4Q3/4RPPP/6K1",
    from: "e3",
    to: "e8",
    san: "Qxe8#",
    hint: "Take on e8 with the queen while your rook backs her up.",
  },
  {
    id: "back-rank-black-double",
    title: "Black Corridor Clash",
    motif: "Black doubled rooks breach rank 1",
    turn: "b",
    fen: "6k1/5ppp/8/8/8/4r3/4rPPP/4R1K1",
    from: "e2",
    to: "e1",
    san: "Rxe1#",
    hint: "Capture the white rook on e1 with your front rook.",
  },
  {
    id: "back-rank-black-queen",
    title: "Velvet Back Rank",
    motif: "Black queen and rook battery",
    turn: "b",
    fen: "6k1/5ppp/8/8/8/2q5/2r2PPP/2R3K1",
    from: "c2",
    to: "c1",
    san: "Rxc1#",
    hint: "Trade into c1 with the rook while your queen protects it.",
  },
  {
    id: "bodens-black",
    title: "Shadow Criss-Cross",
    motif: "Black twin bishop diagonal mate",
    turn: "b",
    fen: "6k1/4b3/8/5b2/8/8/P2P4/2KR4",
    from: "e7",
    to: "a3",
    san: "Ba3#",
    hint: "Swing the dark-squared bishop to a3 to complete the X.",
  },
  {
    id: "anastasia-black",
    title: "Midnight Anastasia",
    motif: "Black knight cages king on h-file",
    turn: "b",
    fen: "6k1/8/4r3/8/8/8/4n1PK/6R1",
    from: "e6",
    to: "h6",
    san: "Rh6#",
    hint: "Slide the rook to the h-file while your knight cuts off g1 and g3.",
  },
  {
    id: "arabian-queenside",
    title: "West Corner Arabian",
    motif: "Rook and knight trap a8 king",
    turn: "w",
    fen: "k7/7R/2N5/8/8/8/5PPP/6K1",
    from: "h7",
    to: "a7",
    san: "Ra7#",
    hint: "Your c6 knight defends a7 and seals b8.",
  },
  {
    id: "box-rook-mate",
    title: "Opposition Rook Mate",
    motif: "King and rook edge checkmate",
    turn: "w",
    fen: "3k4/8/3K4/8/8/8/7R/8",
    from: "h2",
    to: "h8",
    san: "Rh8#",
    hint: "With the kings in opposition, sweep the rook to rank 8.",
  },
  {
    id: "ladder-rook-mate",
    title: "Rolling Rooks",
    motif: "Twin rook ladder checkmate",
    turn: "w",
    fen: "4k3/1R6/8/8/8/8/R7/6K1",
    from: "a2",
    to: "a8",
    san: "Ra8#",
    hint: "Your b7 rook seals rank 7; send the a-rook to rank 8.",
  },
  {
    id: "rook-h1-black",
    title: "King & Rook Finish",
    motif: "Black opposition rook mate",
    turn: "b",
    fen: "8/7r/8/8/8/3k4/8/3K4",
    from: "h7",
    to: "h1",
    san: "Rh1#",
    hint: "Hold opposition with your king and drop the rook to h1.",
  },
  {
    id: "ladder-black",
    title: "Ebony Lawnmower",
    motif: "Black twin rook ladder mate",
    turn: "b",
    fen: "6k1/r7/8/8/8/8/1r6/4K3",
    from: "a7",
    to: "a1",
    san: "Ra1#",
    hint: "Drop the a7 rook all the way to the first rank.",
  },
  {
    id: "opera-black-rook",
    title: "Black Opera Finale",
    motif: "Black bishop guards d1 rook",
    turn: "b",
    fen: "2kr4/ppp2ppp/8/4p3/4P1b1/4Q3/P4PPP/1N2KB1R",
    from: "d8",
    to: "d1",
    san: "Rd1#",
    hint: "Your bishop on g4 already guards d1.",
  },
  {
    id: "epaulette-black",
    title: "Shadow Epaulette",
    motif: "White rooks block own king",
    turn: "b",
    fen: "6k1/8/1q6/8/8/8/8/3RKR2",
    from: "b6",
    to: "e3",
    san: "Qe3#",
    hint: "White's own rooks trap the king on e1.",
  },
  {
    id: "damiano-black",
    title: "Ebony Damiano",
    motif: "Black pawn supports queen on h2",
    turn: "b",
    fen: "6k1/8/7q/8/8/6p1/7P/5R1K",
    from: "h6",
    to: "h2",
    san: "Qxh2#",
    hint: "Your g3 pawn defends the queen on h2.",
  },
  {
    id: "swallows-tail-black",
    title: "Dark Swallow's Tail",
    motif: "White rooks block diagonal escapes",
    turn: "b",
    fen: "6k1/5ppp/8/2q5/5p2/8/4K3/3R1R2",
    from: "c5",
    to: "e3",
    san: "Qe3#",
    hint: "Check on e3 while your f4 pawn defends the queen.",
  },
  {
    id: "lolli-black",
    title: "Ebony Lolli Wedge",
    motif: "Black f3 pawn seals king flights",
    turn: "b",
    fen: "6k1/5ppp/8/8/8/5pPq/5P1P/5RK1",
    from: "h3",
    to: "g2",
    san: "Qg2#",
    hint: "Your f3 pawn protects g2 and blocks h2 escape.",
  },
  {
    id: "queen-king-b",
    title: "Obsidian Opposition",
    motif: "King and queen rank 1 mate",
    turn: "b",
    fen: "8/q7/8/8/8/4k3/8/4K3",
    from: "a7",
    to: "a1",
    san: "Qa1#",
    hint: "Your king seals the 2nd rank; drop the queen to a1.",
  },
];
function squareToCoords(sq) {
  if (typeof sq !== "string" || sq.length !== 2) return null;
  const file = FILES.indexOf(sq[0].toLowerCase());
  const rankNum = Number(sq[1]);
  if (file < 0 || !Number.isInteger(rankNum) || rankNum < 1 || rankNum > 8) {
    return null;
  }
  return { row: 8 - rankNum, col: file };
}
function coordsToSquare(row, col) {
  if (row < 0 || row > 7 || col < 0 || col > 7) return null;
  return `${FILES[col]}${8 - row}`;
}
function parseFenBoard(fenPlacement) {
  const rows = String(fenPlacement || "").trim().split(" ")[0].split("/");
  if (rows.length !== 8) {
    throw new Error(`Invalid FEN placement: ${fenPlacement}`);
  }
  const board = [];
  for (let r = 0; r < 8; r += 1) {
    const rank = [];
    for (const ch of rows[r]) {
      if (ch >= "1" && ch <= "8") {
        const count = Number(ch);
        for (let i = 0; i < count; i += 1) {
          rank.push(null);
        }
      } else if (/^[prnbqkPRNBQK]$/.test(ch)) {
        rank.push(ch);
      } else {
        throw new Error(`Invalid FEN char '${ch}' in ${fenPlacement}`);
      }
    }
    if (rank.length !== 8) {
      throw new Error(`Invalid FEN rank length (${rank.length}) in ${fenPlacement}`);
    }
    board.push(rank);
  }
  return board;
}
function pieceColor(piece) {
  if (!piece) return null;
  return piece === piece.toUpperCase() ? "w" : "b";
}

function isClearRay(board, fromRow, fromCol, toRow, toCol) {
  const stepR = Math.sign(toRow - fromRow);
  const stepC = Math.sign(toCol - fromCol);
  let r = fromRow + stepR;
  let c = fromCol + stepC;
  while (r !== toRow || c !== toCol) {
    if (board[r][c] !== null) return false;
    r += stepR;
    c += stepC;
  }
  return true;
}
function isPseudoLegalMove(board, fromRow, fromCol, toRow, toCol, turn, attackOnly = false) {
  if (fromRow === toRow && fromCol === toCol) return false;
  if (toRow < 0 || toRow > 7 || toCol < 0 || toCol > 7) return false;
  const piece = board[fromRow][fromCol];
  if (!piece || pieceColor(piece) !== turn) return false;
  const target = board[toRow][toCol];
  if (!attackOnly && target && pieceColor(target) === turn) return false;

  const dr = toRow - fromRow;
  const dc = toCol - fromCol;
  const adr = Math.abs(dr);
  const adc = Math.abs(dc);
  const kind = piece.toLowerCase();

  if (kind === "p") {
    const dir = turn === "w" ? -1 : 1;
    const startRow = turn === "w" ? 6 : 1;
    if (attackOnly) {
      return dr === dir && adc === 1;
    }
    if (dc === 0 && dr === dir && !target) return true;
    if (dc === 0 && dr === 2 * dir && fromRow === startRow && !target && !board[fromRow + dir][fromCol]) {
      return true;
    }
    if (adc === 1 && dr === dir && target && pieceColor(target) !== turn) return true;
    return false;
  }
  if (kind === "n") {
    return (adr === 2 && adc === 1) || (adr === 1 && adc === 2);
  }
  if (kind === "b") {
    return adr === adc && isClearRay(board, fromRow, fromCol, toRow, toCol);
  }
  if (kind === "r") {
    return (dr === 0 || dc === 0) && isClearRay(board, fromRow, fromCol, toRow, toCol);
  }
  if (kind === "q") {
    return (dr === 0 || dc === 0 || adr === adc) && isClearRay(board, fromRow, fromCol, toRow, toCol);
  }
  if (kind === "k") {
    return adr <= 1 && adc <= 1;
  }
  return false;
}
function cloneBoard(board) {
  return board.map((row) => row.slice());
}
function applyBoardMove(board, fromRow, fromCol, toRow, toCol) {
  const next = cloneBoard(board);
  next[toRow][toCol] = next[fromRow][fromCol];
  next[fromRow][fromCol] = null;
  return next;
}
function findKing(board, color) {
  const target = color === "w" ? "K" : "k";
  for (let r = 0; r < 8; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      if (board[r][c] === target) return { row: r, col: c };
    }
  }
  return null;
}
function isSquareAttacked(board, targetRow, targetCol, byColor) {
  for (let r = 0; r < 8; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      const piece = board[r][c];
      if (!piece || pieceColor(piece) !== byColor) continue;
      if (isPseudoLegalMove(board, r, c, targetRow, targetCol, byColor, true)) {
        return true;
      }
    }
  }
  return false;
}
function isInCheck(board, color) {
  const king = findKing(board, color);
  if (!king) return false;
  const enemy = color === "w" ? "b" : "w";
  return isSquareAttacked(board, king.row, king.col, enemy);
}
function hasAnyLegalMove(board, color) {
  for (let fr = 0; fr < 8; fr += 1) {
    for (let fc = 0; fc < 8; fc += 1) {
      const piece = board[fr][fc];
      if (!piece || pieceColor(piece) !== color) continue;
      for (let tr = 0; tr < 8; tr += 1) {
        for (let tc = 0; tc < 8; tc += 1) {
          if (!isPseudoLegalMove(board, fr, fc, tr, tc, color, false)) continue;
          const after = applyBoardMove(board, fr, fc, tr, tc);
          if (!isInCheck(after, color)) {
            return true;
          }
        }
      }
    }
  }
  return false;
}
function isCheckmate(board, victimColor) {
  return isInCheck(board, victimColor) && !hasAnyLegalMove(board, victimColor);
}
function getPuzzleLegalTargets(board, fromSq, turn) {
  const from = squareToCoords(fromSq);
  if (!from) return [];
  const piece = board[from.row]?.[from.col];
  if (!piece || pieceColor(piece) !== turn) return [];
  const targets = [];
  for (let tr = 0; tr < 8; tr += 1) {
    for (let tc = 0; tc < 8; tc += 1) {
      if (!isPseudoLegalMove(board, from.row, from.col, tr, tc, turn, false)) continue;
      const after = applyBoardMove(board, from.row, from.col, tr, tc);
      if (!isInCheck(after, turn)) {
        targets.push(coordsToSquare(tr, tc));
      }
    }
  }
  return targets;
}
function evaluatePuzzleMove(puzzle, fromSq, toSq) {
  const from = squareToCoords(fromSq);
  const to = squareToCoords(toSq);
  if (!from || !to) {
    return { valid: false, solved: false, reason: "Select a valid piece and target square." };
  }
  const board = parseFenBoard(puzzle.fen);
  const piece = board[from.row][from.col];
  if (!piece || pieceColor(piece) !== puzzle.turn) {
    return {
      valid: false,
      solved: false,
      reason: `Move a ${puzzle.turn === "w" ? "White" : "Black"} piece.`,
    };
  }
  if (!isPseudoLegalMove(board, from.row, from.col, to.row, to.col, puzzle.turn, false)) {
    return { valid: false, solved: false, reason: "That piece cannot move there." };
  }
  const after = applyBoardMove(board, from.row, from.col, to.row, to.col);
  if (isInCheck(after, puzzle.turn)) {
    return { valid: false, solved: false, reason: "That move leaves your own king in check." };
  }
  const enemy = puzzle.turn === "w" ? "b" : "w";
  if (isCheckmate(after, enemy)) {
    const matchedSan = fromSq === puzzle.from && toSq === puzzle.to ? puzzle.san : `${fromSq}-${toSq}#`;
    return {
      valid: true,
      solved: true,
      san: matchedSan,
      toSq,
      reason: `Checkmate! ${matchedSan}`,
    };
  }
  return {
    valid: true,
    solved: false,
    reason: isInCheck(after, enemy)
      ? "Check, but the king can still escape. Try again."
      : "Not mate in one. Try another move.",
  };
}

// High-contrast crisp inline SVG Staunton silhouettes (legible on both dark & light squares).
const PIECE_PATHS = {
  k: '<path d="M22.5 11.63V6M20 8h5" fill="none" stroke-width="2" stroke-linecap="round"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/><path d="M12.5 37c5.5 3.5 14.5 3.5 20 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-2.5-7.5-12-10.5-16-4-3 6 6 10.5 6 10.5v7z"/><path d="M12.5 30c5.5-3 14.5-3 20 0M12.5 33.5c5.5-3 14.5-3 20 0M12.5 37c5.5-3 14.5-3 20 0" fill="none" stroke-width="1.5"/>',
  q: '<circle cx="6" cy="12" r="2.2"/><circle cx="14" cy="9" r="2.2"/><circle cx="22.5" cy="8" r="2.2"/><circle cx="31" cy="9" r="2.2"/><circle cx="39" cy="12" r="2.2"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/>',
  r: '<path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM14 29.5v-13h17v13H14zM14 16.5L11 14h23l-3 2.5H14zM11 14V9h4v2h5V9h5v2h5V9h4v5H11zM12 32l2-2.5h17l2 2.5H12z"/>',
  b: '<path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.46 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><circle cx="22.5" cy="8" r="2.5"/><path d="M17.5 26h10M15 30h15M22.5 15.5v5M20 18h5" fill="none" stroke-width="1.6" stroke-linecap="round"/>',
  n: '<path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/>',
  p: '<path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z"/>',
};
function renderPieceSvg(piece) {
  if (!piece) return "";
  const isWhite = piece === piece.toUpperCase();
  const kind = piece.toLowerCase();
  const body = PIECE_PATHS[kind];
  if (!body) return "";
  const fill = isWhite ? "#FAF6EE" : "#1C1814";
  const stroke = isWhite ? "#211B16" : "#E8D7B4";
  return `<svg class="mmts-chess-piece mmts-chess-piece--${isWhite ? "w" : "b"}" viewBox="0 0 45 45" width="32" height="32" aria-hidden="true" fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round">${body}</svg>`;
}
function knightGlyphSvg(size = 16) {
  return `<svg viewBox="0 0 45 45" width="${size}" height="${size}" aria-hidden="true" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/></svg>`;
}

const PIECE_NAMES = {
  k: "King",
  q: "Queen",
  r: "Rook",
  b: "Bishop",
  n: "Knight",
  p: "Pawn",
};
function describePiece(piece) {
  if (!piece) return "";
  const color = piece === piece.toUpperCase() ? "White" : "Black";
  const name = PIECE_NAMES[piece.toLowerCase()] || "Piece";
  return `${color} ${name}`;
}


// --- chess-engine.js ---
// Standard chess engine (castling, en passant, promotion, draws, undo) + alpha-beta bot.
const INITIAL_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const BOT_LEVELS = {
  casual: { label: "Casual", depth: 1 },
  club: { label: "Club", depth: 2 },
  strong: { label: "Strong", depth: 3 },
};

const ENGINE_PIECE_VALUES = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 20000 };
const ENGINE_MAT_UNITS = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const ENGINE_PROMO_ORDER = ["q", "r", "b", "n"];
const ENGINE_START_COUNTS = { p: 8, n: 2, b: 2, r: 2, q: 1 };

// Midgame piece-square tables from White's perspective (row 0 = rank 8).
const ENGINE_PST = {
  p: [
    0, 0, 0, 0, 0, 0, 0, 0,
    50, 50, 50, 50, 50, 50, 50, 50,
    10, 10, 20, 30, 30, 20, 10, 10,
    5, 5, 10, 25, 25, 10, 5, 5,
    0, 0, 0, 20, 20, 0, 0, 0,
    5, -5, -10, 0, 0, -10, -5, 5,
    5, 10, 10, -20, -20, 10, 10, 5,
    0, 0, 0, 0, 0, 0, 0, 0,
  ],
  n: [
    -50, -40, -30, -30, -30, -30, -40, -50,
    -40, -20, 0, 0, 0, 0, -20, -40,
    -30, 0, 10, 15, 15, 10, 0, -30,
    -30, 5, 15, 20, 20, 15, 5, -30,
    -30, 0, 15, 20, 20, 15, 0, -30,
    -30, 5, 10, 15, 15, 10, 5, -30,
    -40, -20, 0, 5, 5, 0, -20, -40,
    -50, -40, -30, -30, -30, -30, -40, -50,
  ],
  b: [
    -20, -10, -10, -10, -10, -10, -10, -20,
    -10, 0, 0, 0, 0, 0, 0, -10,
    -10, 0, 5, 10, 10, 5, 0, -10,
    -10, 5, 5, 10, 10, 5, 5, -10,
    -10, 0, 10, 10, 10, 10, 0, -10,
    -10, 10, 10, 10, 10, 10, 10, -10,
    -10, 5, 0, 0, 0, 0, 5, -10,
    -20, -10, -10, -10, -10, -10, -10, -20,
  ],
  r: [
    0, 0, 0, 0, 0, 0, 0, 0,
    5, 10, 10, 10, 10, 10, 10, 5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    0, 0, 0, 5, 5, 0, 0, 0,
  ],
  q: [
    -20, -10, -10, -5, -5, -10, -10, -20,
    -10, 0, 0, 0, 0, 0, 0, -10,
    -10, 0, 5, 5, 5, 5, 0, -10,
    -5, 0, 5, 5, 5, 5, 0, -5,
    0, 0, 5, 5, 5, 5, 0, -5,
    -10, 5, 5, 5, 5, 5, 0, -10,
    -10, 0, 5, 0, 0, 0, 0, -10,
    -20, -10, -10, -5, -5, -10, -10, -20,
  ],
  k: [
    -30, -40, -40, -50, -50, -40, -40, -30,
    -30, -40, -40, -50, -50, -40, -40, -30,
    -30, -40, -40, -50, -50, -40, -40, -30,
    -30, -40, -40, -50, -50, -40, -40, -30,
    -20, -30, -30, -40, -40, -30, -30, -20,
    -10, -20, -20, -20, -20, -20, -20, -10,
    20, 20, 0, 0, 0, 0, 20, 20,
    20, 30, 10, 0, 0, 10, 30, 20,
  ],
};

function canCaptureEnPassant(board, turn, epSquare) {
  if (!epSquare) return false;
  const ep = squareToCoords(epSquare);
  if (!ep || board[ep.row][ep.col] !== null) return false;
  const pawnChar = turn === "w" ? "P" : "p";
  const fromRow = turn === "w" ? ep.row + 1 : ep.row - 1;
  if (fromRow < 0 || fromRow > 7) return false;
  const enemyPawn = turn === "w" ? "p" : "P";
  if (board[fromRow][ep.col] !== enemyPawn) return false;
  for (const dc of [-1, 1]) {
    const fc = ep.col + dc;
    if (fc < 0 || fc > 7 || board[fromRow][fc] !== pawnChar) continue;
    const next = cloneBoard(board);
    next[ep.row][ep.col] = pawnChar;
    next[fromRow][fc] = null;
    next[fromRow][ep.col] = null;
    if (!isInCheck(next, turn)) return true;
  }
  return false;
}

function enginePositionKey(board, turn, castling, epSquare) {
  let rows = "";
  for (let r = 0; r < 8; r += 1) {
    let empty = 0;
    for (let c = 0; c < 8; c += 1) {
      const pc = board[r][c];
      if (!pc) {
        empty += 1;
      } else {
        if (empty) {
          rows += empty;
          empty = 0;
        }
        rows += pc;
      }
    }
    if (empty) rows += empty;
    if (r < 7) rows += "/";
  }
  const castleStr =
    `${castling.K ? "K" : ""}${castling.Q ? "Q" : ""}${castling.k ? "k" : ""}${castling.q ? "q" : ""}` || "-";
  const effectiveEp = epSquare && canCaptureEnPassant(board, turn, epSquare) ? epSquare : "-";
  return `${rows} ${turn} ${castleStr} ${effectiveEp}`;
}

function engineCloneSnapshot(state) {
  return {
    board: cloneBoard(state.board),
    turn: state.turn,
    castling: { ...state.castling },
    epSquare: state.epSquare,
    halfmoveClock: state.halfmoveClock,
    fullmoveNumber: state.fullmoveNumber,
    history: state.history.slice(),
    positionCounts: { ...state.positionCounts },
    lastMove: state.lastMove ? { ...state.lastMove } : null,
  };
}
function createGameState(fen = INITIAL_FEN) {
  const parts = String(fen || INITIAL_FEN).trim().split(/\s+/);
  const board = parseFenBoard(parts[0]);
  const turn = parts[1] === "b" ? "b" : "w";
  const castleField = parts[2] || "-";
  const castling = {
    K: castleField.includes("K"),
    Q: castleField.includes("Q"),
    k: castleField.includes("k"),
    q: castleField.includes("q"),
  };
  const epSquare = parts[3] && parts[3] !== "-" && squareToCoords(parts[3]) ? parts[3].toLowerCase() : null;
  const halfmoveClock = Number.isInteger(Number(parts[4])) && Number(parts[4]) >= 0 ? Number(parts[4]) : 0;
  const fullmoveNumber = Number.isInteger(Number(parts[5])) && Number(parts[5]) >= 1 ? Number(parts[5]) : 1;
  const key = enginePositionKey(board, turn, castling, epSquare);
  return {
    board,
    turn,
    castling,
    epSquare,
    halfmoveClock,
    fullmoveNumber,
    history: [],
    positionCounts: { [key]: 1 },
    lastMove: null,
    undoStack: [],
  };
}

function applyRawMove(state, move) {
  const nextBoard = cloneBoard(state.board);
  const moving = nextBoard[move.fromRow][move.fromCol];
  nextBoard[move.fromRow][move.fromCol] = null;

  if (move.isEnPassant) {
    const capRow = state.turn === "w" ? move.toRow + 1 : move.toRow - 1;
    nextBoard[capRow][move.toCol] = null;
  }

  if (move.isCastle) {
    if (move.isCastle === "K") {
      nextBoard[7][5] = nextBoard[7][7];
      nextBoard[7][7] = null;
    } else if (move.isCastle === "Q") {
      nextBoard[7][3] = nextBoard[7][0];
      nextBoard[7][0] = null;
    } else if (move.isCastle === "k") {
      nextBoard[0][5] = nextBoard[0][7];
      nextBoard[0][7] = null;
    } else if (move.isCastle === "q") {
      nextBoard[0][3] = nextBoard[0][0];
      nextBoard[0][0] = null;
    }
  }

  const placedPiece = move.promo
    ? state.turn === "w"
      ? move.promo.toUpperCase()
      : move.promo.toLowerCase()
    : moving;
  nextBoard[move.toRow][move.toCol] = placedPiece;

  const nextCastling = { ...state.castling };
  if (moving === "K") {
    nextCastling.K = false;
    nextCastling.Q = false;
  } else if (moving === "k") {
    nextCastling.k = false;
    nextCastling.q = false;
  }
  if (move.from === "h1" || move.to === "h1") nextCastling.K = false;
  if (move.from === "a1" || move.to === "a1") nextCastling.Q = false;
  if (move.from === "h8" || move.to === "h8") nextCastling.k = false;
  if (move.from === "a8" || move.to === "a8") nextCastling.q = false;

  let nextEp = null;
  if (moving.toLowerCase() === "p" && Math.abs(move.toRow - move.fromRow) === 2) {
    const midRow = (move.fromRow + move.toRow) / 2;
    nextEp = coordsToSquare(midRow, move.fromCol);
  }

  const nextTurn = state.turn === "w" ? "b" : "w";
  const nextHalfmove = moving.toLowerCase() === "p" || move.captured ? 0 : state.halfmoveClock + 1;
  const nextFullmove = state.turn === "b" ? state.fullmoveNumber + 1 : state.fullmoveNumber;

  return {
    board: nextBoard,
    turn: nextTurn,
    castling: nextCastling,
    epSquare: nextEp,
    halfmoveClock: nextHalfmove,
    fullmoveNumber: nextFullmove,
  };
}

const ENGINE_KNIGHT_DELTAS = [
  [-2, -1], [-2, 1], [-1, -2], [-1, 2],
  [1, -2], [1, 2], [2, -1], [2, 1],
];
const ENGINE_BISHOP_DIRS = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
const ENGINE_ROOK_DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];
const ENGINE_KING_DIRS = [
  [-1, -1], [-1, 0], [-1, 1],
  [0, -1], [0, 1],
  [1, -1], [1, 0], [1, 1],
];

function pushCandidateMove(state, moves, turn, fr, fc, tr, tc, piece, target, capturesOnly) {
  const kind = piece.toLowerCase();
  const isPromo = kind === "p" && ((turn === "w" && tr === 0) || (turn === "b" && tr === 7));
  if (capturesOnly && !target && !isPromo) return;
  const candidate = {
    from: coordsToSquare(fr, fc),
    to: coordsToSquare(tr, tc),
    fromRow: fr,
    fromCol: fc,
    toRow: tr,
    toCol: tc,
    piece,
    captured: target || null,
    promo: isPromo ? "q" : null,
    isCastle: null,
    isEnPassant: false,
  };
  const after = applyRawMove(state, candidate);
  if (isInCheck(after.board, turn)) return;
  if (isPromo) {
    for (const p of ENGINE_PROMO_ORDER) {
      moves.push({ ...candidate, promo: p });
    }
  } else {
    moves.push(candidate);
  }
}
function generateLegalMoves(state, capturesOnly = false) {
  const { board, turn, castling, epSquare } = state;
  const enemy = turn === "w" ? "b" : "w";
  const moves = [];
  const epCoords = epSquare ? squareToCoords(epSquare) : null;

  for (let fr = 0; fr < 8; fr += 1) {
    for (let fc = 0; fc < 8; fc += 1) {
      const piece = board[fr][fc];
      if (!piece || pieceColor(piece) !== turn) continue;
      const kind = piece.toLowerCase();

      if (kind === "p") {
        const dir = turn === "w" ? -1 : 1;
        const startRow = turn === "w" ? 6 : 1;
        const oneR = fr + dir;
        if (oneR >= 0 && oneR <= 7) {
          if (!board[oneR][fc]) {
            pushCandidateMove(state, moves, turn, fr, fc, oneR, fc, piece, null, capturesOnly);
            if (!capturesOnly && fr === startRow && !board[fr + 2 * dir][fc]) {
              pushCandidateMove(state, moves, turn, fr, fc, fr + 2 * dir, fc, piece, null, false);
            }
          }
          for (const dc of [-1, 1]) {
            const tc = fc + dc;
            if (tc < 0 || tc > 7) continue;
            const target = board[oneR][tc];
            if (target && pieceColor(target) === enemy) {
              pushCandidateMove(state, moves, turn, fr, fc, oneR, tc, piece, target, capturesOnly);
            } else if (
              epCoords &&
              oneR === epCoords.row &&
              tc === epCoords.col &&
              !target &&
              board[fr][tc] &&
              pieceColor(board[fr][tc]) === enemy &&
              board[fr][tc].toLowerCase() === "p"
            ) {
              const candidate = {
                from: coordsToSquare(fr, fc),
                to: epSquare,
                fromRow: fr,
                fromCol: fc,
                toRow: oneR,
                toCol: tc,
                piece,
                captured: board[fr][tc],
                promo: null,
                isCastle: null,
                isEnPassant: true,
              };
              const after = applyRawMove(state, candidate);
              if (!isInCheck(after.board, turn)) {
                moves.push(candidate);
              }
            }
          }
        }
      } else if (kind === "n") {
        for (const [dr, dc] of ENGINE_KNIGHT_DELTAS) {
          const tr = fr + dr;
          const tc = fc + dc;
          if (tr < 0 || tr > 7 || tc < 0 || tc > 7) continue;
          const target = board[tr][tc];
          if (target && pieceColor(target) === turn) continue;
          pushCandidateMove(state, moves, turn, fr, fc, tr, tc, piece, target, capturesOnly);
        }
      } else if (kind === "b" || kind === "r" || kind === "q") {
        const dirs =
          kind === "b"
            ? ENGINE_BISHOP_DIRS
            : kind === "r"
              ? ENGINE_ROOK_DIRS
              : ENGINE_KING_DIRS;
        for (const [dr, dc] of dirs) {
          let tr = fr + dr;
          let tc = fc + dc;
          while (tr >= 0 && tr <= 7 && tc >= 0 && tc <= 7) {
            const target = board[tr][tc];
            if (!target) {
              if (!capturesOnly) {
                pushCandidateMove(state, moves, turn, fr, fc, tr, tc, piece, null, false);
              }
            } else {
              if (pieceColor(target) === enemy) {
                pushCandidateMove(state, moves, turn, fr, fc, tr, tc, piece, target, capturesOnly);
              }
              break;
            }
            tr += dr;
            tc += dc;
          }
        }
      } else if (kind === "k") {
        for (const [dr, dc] of ENGINE_KING_DIRS) {
          const tr = fr + dr;
          const tc = fc + dc;
          if (tr < 0 || tr > 7 || tc < 0 || tc > 7) continue;
          const target = board[tr][tc];
          if (target && pieceColor(target) === turn) continue;
          pushCandidateMove(state, moves, turn, fr, fc, tr, tc, piece, target, capturesOnly);
        }

        if (!capturesOnly && !isInCheck(board, turn)) {
          const homeRow = turn === "w" ? 7 : 0;
          if (fr === homeRow && fc === 4) {
            const canK = turn === "w" ? castling.K : castling.k;
            const canQ = turn === "w" ? castling.Q : castling.q;
            const rookChar = turn === "w" ? "R" : "r";
            const fromSq = coordsToSquare(homeRow, 4);
            if (
              canK &&
              board[homeRow][7] === rookChar &&
              !board[homeRow][5] &&
              !board[homeRow][6] &&
              !isSquareAttacked(board, homeRow, 5, enemy) &&
              !isSquareAttacked(board, homeRow, 6, enemy)
            ) {
              moves.push({
                from: fromSq,
                to: coordsToSquare(homeRow, 6),
                fromRow: homeRow,
                fromCol: 4,
                toRow: homeRow,
                toCol: 6,
                piece,
                captured: null,
                promo: null,
                isCastle: turn === "w" ? "K" : "k",
                isEnPassant: false,
              });
            }
            if (
              canQ &&
              board[homeRow][0] === rookChar &&
              !board[homeRow][3] &&
              !board[homeRow][2] &&
              !board[homeRow][1] &&
              !isSquareAttacked(board, homeRow, 3, enemy) &&
              !isSquareAttacked(board, homeRow, 2, enemy)
            ) {
              moves.push({
                from: fromSq,
                to: coordsToSquare(homeRow, 2),
                fromRow: homeRow,
                fromCol: 4,
                toRow: homeRow,
                toCol: 2,
                piece,
                captured: null,
                promo: null,
                isCastle: turn === "w" ? "Q" : "q",
                isEnPassant: false,
              });
            }
          }
        }
      }
    }
  }
  return moves;
}
function getLegalMovesFrom(state, square) {
  const seenTargets = new Set();
  const list = [];
  for (const m of generateLegalMoves(state)) {
    if (m.from !== square) continue;
    if (seenTargets.has(m.to)) continue;
    seenTargets.add(m.to);
    list.push(m);
  }
  return list;
}

function isInsufficientMaterial(board) {
  const minor = [];
  for (let r = 0; r < 8; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      const pc = board[r][c];
      if (!pc) continue;
      const k = pc.toLowerCase();
      if (k === "k") continue;
      if (k === "p" || k === "r" || k === "q") return false;
      minor.push({ kind: k, sqColor: (r + c) % 2 });
    }
  }
  if (minor.length <= 1) return true;
  if (minor.length === 2 && minor[0].kind === "b" && minor[1].kind === "b") {
    return minor[0].sqColor === minor[1].sqColor;
  }
  return false;
}
function getGameStatus(state) {
  const legal = generateLegalMoves(state);
  const inCheck = isInCheck(state.board, state.turn);
  const opponent = state.turn === "w" ? "b" : "w";

  if (legal.length === 0) {
    if (inCheck) {
      return {
        over: true,
        result: "checkmate",
        winner: opponent,
        inCheck: true,
        reason: `Checkmate! ${opponent === "w" ? "White" : "Black"} wins.`,
      };
    }
    return {
      over: true,
      result: "stalemate",
      winner: null,
      inCheck: false,
      reason: "Draw by stalemate.",
    };
  }
  if (isInsufficientMaterial(state.board)) {
    return {
      over: true,
      result: "draw_insufficient",
      winner: null,
      inCheck,
      reason: "Draw by insufficient material.",
    };
  }
  if (state.halfmoveClock >= 100) {
    return {
      over: true,
      result: "draw_50move",
      winner: null,
      inCheck,
      reason: "Draw by 50-move rule.",
    };
  }
  const key = enginePositionKey(state.board, state.turn, state.castling, state.epSquare);
  if ((state.positionCounts?.[key] || 0) >= 3) {
    return {
      over: true,
      result: "draw_repetition",
      winner: null,
      inCheck,
      reason: "Draw by threefold repetition.",
    };
  }
  return {
    over: false,
    result: "playing",
    winner: null,
    inCheck,
    reason: inCheck
      ? `${state.turn === "w" ? "White" : "Black"} is in check.`
      : `${state.turn === "w" ? "White" : "Black"} to move.`,
  };
}

function formatSan(state, legalMoves, move, afterState) {
  let san = "";
  if (move.isCastle === "K" || move.isCastle === "k") {
    san = "O-O";
  } else if (move.isCastle === "Q" || move.isCastle === "q") {
    san = "O-O-O";
  } else {
    const kind = move.piece.toLowerCase();
    if (kind === "p") {
      if (move.captured) san += `${move.from[0]}x`;
      san += move.to;
    } else {
      san += kind.toUpperCase();
      const peers = legalMoves.filter(
        (m) => m.piece === move.piece && m.to === move.to && m.from !== move.from,
      );
      if (peers.length > 0) {
        const sameFile = peers.some((m) => m.from[0] === move.from[0]);
        const sameRank = peers.some((m) => m.from[1] === move.from[1]);
        if (!sameFile) san += move.from[0];
        else if (!sameRank) san += move.from[1];
        else san += move.from;
      }
      if (move.captured) san += "x";
      san += move.to;
    }
    if (move.promo) san += `=${move.promo.toUpperCase()}`;
  }

  const oppInCheck = isInCheck(afterState.board, afterState.turn);
  if (oppInCheck) {
    const oppMoves = generateLegalMoves(afterState);
    san += oppMoves.length === 0 ? "#" : "+";
  }
  return san;
}
function applyGameMove(state, fromSq, toSq, promo = "q") {
  const legalMoves = generateLegalMoves(state);
  const chosen =
    legalMoves.find((m) => m.from === fromSq && m.to === toSq && (!m.promo || m.promo === promo)) ||
    legalMoves.find((m) => m.from === fromSq && m.to === toSq);
  if (!chosen) return null;

  const after = applyRawMove(state, chosen);
  const key = enginePositionKey(after.board, after.turn, after.castling, after.epSquare);
  const nextCounts = { ...state.positionCounts, [key]: (state.positionCounts?.[key] || 0) + 1 };
  const afterFull = {
    ...after,
    positionCounts: nextCounts,
    history: [],
    lastMove: { from: chosen.from, to: chosen.to },
    undoStack: [],
  };
  const san = formatSan(state, legalMoves, chosen, afterFull);
  afterFull.history = [...state.history, { san, from: chosen.from, to: chosen.to, color: state.turn }];
  afterFull.undoStack = [...state.undoStack, engineCloneSnapshot(state)];
  return afterFull;
}
function undoLastMove(state) {
  if (!state.undoStack || state.undoStack.length === 0) return state;
  const prev = state.undoStack[state.undoStack.length - 1];
  return {
    ...prev,
    undoStack: state.undoStack.slice(0, -1),
  };
}
function getCapturedAndMaterial(state) {
  const remainingW = { p: 0, n: 0, b: 0, r: 0, q: 0 };
  const remainingB = { p: 0, n: 0, b: 0, r: 0, q: 0 };
  let matW = 0;
  let matB = 0;

  for (let r = 0; r < 8; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      const pc = state.board[r][c];
      if (!pc) continue;
      const k = pc.toLowerCase();
      if (k === "k") continue;
      if (pieceColor(pc) === "w") {
        remainingW[k] += 1;
        matW += ENGINE_MAT_UNITS[k] || 0;
      } else {
        remainingB[k] += 1;
        matB += ENGINE_MAT_UNITS[k] || 0;
      }
    }
  }

  const order = ["q", "r", "b", "n", "p"];
  let promotedW = 0;
  let promotedB = 0;
  for (const k of ["q", "r", "b", "n"]) {
    promotedW += Math.max(0, remainingW[k] - ENGINE_START_COUNTS[k]);
    promotedB += Math.max(0, remainingB[k] - ENGINE_START_COUNTS[k]);
  }
  const whiteCaptured = [];
  const blackCaptured = [];
  for (const k of order) {
    const rawMissingB = Math.max(0, ENGINE_START_COUNTS[k] - remainingB[k]);
    const missingB = k === "p" ? Math.max(0, rawMissingB - promotedB) : rawMissingB;
    for (let i = 0; i < missingB; i += 1) whiteCaptured.push(k);
    const rawMissingW = Math.max(0, ENGINE_START_COUNTS[k] - remainingW[k]);
    const missingW = k === "p" ? Math.max(0, rawMissingW - promotedW) : rawMissingW;
    for (let i = 0; i < missingW; i += 1) blackCaptured.push(k.toUpperCase());
  }

  return {
    whiteCaptured,
    blackCaptured,
    diff: matW - matB, // positive = White ahead
  };
}

function evaluateBoard(board, turn) {
  let scoreWhite = 0;
  for (let r = 0; r < 8; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      const pc = board[r][c];
      if (!pc) continue;
      const kind = pc.toLowerCase();
      const isW = pieceColor(pc) === "w";
      const pstIdx = isW ? r * 8 + c : (7 - r) * 8 + c;
      const val = (ENGINE_PIECE_VALUES[kind] || 0) + (ENGINE_PST[kind]?.[pstIdx] || 0);
      scoreWhite += isW ? val : -val;
    }
  }
  return turn === "w" ? scoreWhite : -scoreWhite;
}

function scoreMoveOrder(m) {
  let s = 0;
  if (m.captured) {
    const vic = ENGINE_PIECE_VALUES[m.captured.toLowerCase()] || 0;
    const att = ENGINE_PIECE_VALUES[m.piece.toLowerCase()] || 0;
    s += 10000 + vic * 10 - att;
  }
  if (m.promo) s += 8000 + (ENGINE_PIECE_VALUES[m.promo] || 0);
  if (m.isCastle) s += 400;
  return s;
}

function orderMoves(moves) {
  return moves
    .filter((m) => !m.promo || m.promo === "q")
    .sort((a, b) => scoreMoveOrder(b) - scoreMoveOrder(a));
}

function quiesce(state, alpha, beta, qDepth, ctx) {
  ctx.nodes += 1;
  const standPat = evaluateBoard(state.board, state.turn);
  if (standPat >= beta) return beta;
  if (standPat > alpha) alpha = standPat;
  if (qDepth <= 0 || ctx.nodes >= ctx.maxNodes) return alpha;

  const caps = orderMoves(generateLegalMoves(state, true));
  for (const m of caps) {
    if (ctx.nodes >= ctx.maxNodes) break;
    const next = applyRawMove(state, m);
    const val = -quiesce(next, -beta, -alpha, qDepth - 1, ctx);
    if (val >= beta) return beta;
    if (val > alpha) alpha = val;
  }
  return alpha;
}

function negamax(state, depth, alpha, beta, ply, ctx) {
  if (depth <= 0 || ctx.nodes >= ctx.maxNodes) {
    if (isInCheck(state.board, state.turn) && generateLegalMoves(state, false).length === 0) {
      return -100000 + ply;
    }
    return ctx.useQuiesce ? quiesce(state, alpha, beta, 1, ctx) : evaluateBoard(state.board, state.turn);
  }
  ctx.nodes += 1;
  const legal = orderMoves(generateLegalMoves(state, false));
  if (legal.length === 0) {
    if (isInCheck(state.board, state.turn)) {
      return -100000 + ply;
    }
    return 0;
  }

  let best = -Infinity;
  for (const m of legal) {
    if (ctx.nodes >= ctx.maxNodes) break;
    const next = applyRawMove(state, m);
    const val = -negamax(next, depth - 1, -beta, -alpha, ply + 1, ctx);
    if (val > best) best = val;
    if (val > alpha) alpha = val;
    if (alpha >= beta) break;
  }
  return best === -Infinity ? evaluateBoard(state.board, state.turn) : best;
}
function chooseBotMove(state, level = "club") {
  const cfg = BOT_LEVELS[level] || BOT_LEVELS.club;
  const legal = orderMoves(generateLegalMoves(state, false));
  if (legal.length === 0) return null;
  if (legal.length === 1) return legal[0];

  const ctx = {
    nodes: 0,
    maxNodes: cfg.depth >= 3 ? 4500 : cfg.depth === 2 ? 2500 : 800,
    useQuiesce: cfg.depth >= 3,
  };

  const scored = [];
  let alpha = -Infinity;
  const beta = Infinity;

  for (const m of legal) {
    const next = applyRawMove(state, m);
    const val = -negamax(next, cfg.depth - 1, -beta, -alpha, 1, ctx);
    scored.push({ move: m, score: val });
    if (cfg.depth >= 2 && val > alpha) {
      alpha = val;
    }
    if (ctx.nodes >= ctx.maxNodes && scored.length >= 4) break;
  }

  scored.sort((a, b) => b.score - a.score);
  const topScore = scored[0].score;

  // Immediate checkmate is always played regardless of difficulty.
  if (topScore >= 99000) return scored[0].move;

  if (level === "casual") {
    const pool = scored.slice(0, 3).filter((item) => topScore - item.score <= 140);
    return pool[Math.floor(Math.random() * pool.length)].move;
  }
  if (level === "club") {
    const pool = scored.slice(0, 2).filter((item) => topScore - item.score <= 12);
    return pool[Math.floor(Math.random() * pool.length)].move;
  }
  return scored[0].move;
}
function findCheckedKingSquare(board, turn) {
  if (!isInCheck(board, turn)) return null;
  const k = findKing(board, turn);
  return k ? coordsToSquare(k.row, k.col) : null;
}


// --- chess-widget.js ---



const FOCUS_PRESETS_MIN = [3, 5, 15, 25];
const BLITZ_PRESETS = [
  { id: "180:2", label: "3+2", baseSec: 180, incSec: 2 },
  { id: "300:0", label: "5+0", baseSec: 300, incSec: 0 },
  { id: "300:3", label: "5+3", baseSec: 300, incSec: 3 },
  { id: "600:0", label: "10+0", baseSec: 600, incSec: 0 },
];
const CAPTURED_GLYPHS = {
  q: "\u265B",
  r: "\u265C",
  b: "\u265D",
  n: "\u265E",
  p: "\u265F",
  Q: "\u2655",
  R: "\u2656",
  B: "\u2657",
  N: "\u2658",
  P: "\u2659",
};

function loadSolvedSet() {
  try {
    const raw = window.localStorage.getItem(CHESS_SOLVED_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((id) => typeof id === "string"));
    }
  } catch {
    // Ignore storage restriction.
  }
  return new Set();
}

function saveSolvedSet(solvedSet) {
  try {
    window.localStorage.setItem(CHESS_SOLVED_STORAGE_KEY, JSON.stringify(Array.from(solvedSet)));
  } catch {
    // Ignore storage restriction.
  }
}

function loadStats() {
  try {
    const raw = window.localStorage.getItem(CHESS_STATS_STORAGE_KEY);
    if (!raw) return { w: 0, d: 0, l: 0 };
    const parsed = JSON.parse(raw);
    return {
      w: Number.isInteger(parsed?.w) && parsed.w >= 0 ? parsed.w : 0,
      d: Number.isInteger(parsed?.d) && parsed.d >= 0 ? parsed.d : 0,
      l: Number.isInteger(parsed?.l) && parsed.l >= 0 ? parsed.l : 0,
    };
  } catch {
    return { w: 0, d: 0, l: 0 };
  }
}

function saveStats(stats) {
  try {
    window.localStorage.setItem(CHESS_STATS_STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage restriction.
  }
}

function loadVisionBest() {
  try {
    const raw = Number(window.localStorage.getItem(CHESS_VISION_BEST_STORAGE_KEY));
    return Number.isInteger(raw) && raw >= 0 ? raw : 0;
  } catch {
    return 0;
  }
}

function saveVisionBest(best) {
  try {
    window.localStorage.setItem(CHESS_VISION_BEST_STORAGE_KEY, String(best));
  } catch {
    // Ignore storage restriction.
  }
}

function formatClockMMSS(totalSeconds) {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function formatBlitzMMSS(totalSeconds) {
  const clamped = totalSeconds <= 0 ? 0 : Math.ceil(totalSeconds);
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function formatLocalHHMM(now = new Date()) {
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

function pickRandomSquare(excludeSq = null) {
  for (let i = 0; i < 12; i += 1) {
    const sq = `${FILES[Math.floor(Math.random() * 8)]}${1 + Math.floor(Math.random() * 8)}`;
    if (sq !== excludeSq) return sq;
  }
  return excludeSq === "e4" ? "d5" : "e4";
}

function formatMoveHistory(history) {
  if (!history || history.length === 0) return "";
  const pairs = [];
  for (let i = 0; i < history.length; i += 2) {
    const num = Math.floor(i / 2) + 1;
    const wMove = history[i]?.san || "";
    const bMove = history[i + 1]?.san || "";
    pairs.push(`${num}. ${wMove}${bMove ? ` ${bMove}` : ""}`);
  }
  return pairs.join("  ");
}
class ChessWidget {
  constructor() {
    this.isOpen = false;
    this.activeTab = "play";

    // Play vs Bot state
    this.botLevel = "club";
    this.playerColor = "w";
    this.gameFlipped = false;
    this.gameState = createGameState();
    this.gameSelected = null;
    this.gameLegalTargets = new Set();
    this.gameStats = loadStats();
    this.gameStatRecorded = false;
    this.botThinking = false;
    this.botMoveTimer = null;

    // Tactics state (50 verified unique Mate-in-1 puzzles)
    this.puzzleIndex = 0;
    this.tacticsFilter = "all"; // "all" | "unsolved"
    this.selectedSquare = null;
    this.tacticsLegalTargets = new Set();
    this.hintShown = false;
    this.solvedSet = loadSolvedSet();
    this.tacticsStreak = 0;
    this.statusMessage = "";
    this.statusKind = "info";
    this.solvedCurrent = false;
    this.solvedToSquare = null;
    this.boardState = null;

    // Vision Coordinate Drill state
    this.visionActive = false;
    this.visionRemainingSec = 30;
    this.visionEndAtMs = null;
    this.visionTarget = pickRandomSquare();
    this.visionScore = 0;
    this.visionAttempts = 0;
    this.visionBest = loadVisionBest();
    this.visionShowLabels = true;
    this.visionFlipped = false;
    this.visionLastFlashSq = null;
    this.visionLastFlashKind = null;
    this.visionFlashTimer = null;
    this.visionStatus = "Press Start to train square coordinates.";

    // Clock state (Focus Timer + 2P Blitz)
    this.clockMode = "focus"; // "focus" | "blitz"
    this.clockDurationSec = 5 * 60;
    this.clockRemainingSec = 5 * 60;
    this.clockRunning = false;
    this.clockEndAtMs = null;
    this.clockDone = false;

    this.blitzPresetId = "180:2";
    this.blitzBaseSec = 180;
    this.blitzIncSec = 2;
    this.blitzWhiteSec = 180;
    this.blitzBlackSec = 180;
    this.blitzTurn = "w";
    this.blitzRunning = false;
    this.blitzStarted = false;
    this.blitzFlagged = null; // "w" | "b" | null
    this.blitzLastTickMs = null;
    this.blitzWhiteMoves = 0;
    this.blitzBlackMoves = 0;

    this.tickTimer = null;
    this.dockEl = null;
    this.dockBtn = null;
    this.dockTimeEl = null;
    this.dockBadgeEl = null;
    this.drawerEl = null;
    this.onKeyDownBound = (e) => this.handleKeyDown(e);
  }

  mount() {
    if (this.dockEl) return;

    this.dockEl = document.createElement("div");
    this.dockEl.id = "mmts-chess-dock";
    this.dockEl.className = "mmts-dock mmts-dock--chess";
    this.dockEl.innerHTML = `
      <button type="button" class="mmts-dock-btn mmts-dock-btn--chess" aria-expanded="false" aria-controls="mmts-chess-drawer" aria-label="Open Grandmaster Studio">
        <span class="mmts-dock-icon">${knightGlyphSvg(17)}</span>
        <span class="mmts-dock-label" id="mmts-chess-dock-time">${formatLocalHHMM()}</span>
        <span class="mmts-dock-count" id="mmts-chess-dock-count" hidden></span>
      </button>
    `;

    this.dockBtn = this.dockEl.querySelector("button");
    this.dockTimeEl = this.dockEl.querySelector("#mmts-chess-dock-time");
    this.dockBadgeEl = this.dockEl.querySelector("#mmts-chess-dock-count");
    this.dockBtn.addEventListener("click", () => this.toggleDrawer());

    this.drawerEl = document.createElement("div");
    this.drawerEl.id = "mmts-chess-drawer";
    this.drawerEl.className = "mmts-drawer mmts-drawer--chess";
    this.drawerEl.setAttribute("role", "dialog");
    this.drawerEl.setAttribute("aria-label", "Grandmaster Chess Studio");
    this.drawerEl.hidden = true;

    document.body.appendChild(this.dockEl);
    document.body.appendChild(this.drawerEl);
    document.addEventListener("keydown", this.onKeyDownBound);

    this.loadPuzzle(this.puzzleIndex);
    this.updateDock();
    this.startTickLoop();
  }

  startTickLoop() {
    if (this.tickTimer !== null) return;
    this.tickTimer = window.setInterval(() => {
      const nowMs = Date.now();
      let needClockRender = false;

      if (this.clockRunning && this.clockEndAtMs !== null) {
        const nextRemaining = Math.max(0, Math.ceil((this.clockEndAtMs - nowMs) / 1000));
        this.clockRemainingSec = nextRemaining;
        if (nextRemaining === 0) {
          this.clockRunning = false;
          this.clockEndAtMs = null;
          this.clockDone = true;
          needClockRender = true;
        } else if (this.isOpen && this.activeTab === "clock" && this.clockMode === "focus") {
          const readout = this.drawerEl?.querySelector("#mmts-clock-readout");
          if (readout) readout.textContent = formatClockMMSS(this.clockRemainingSec);
        }
      }

      if (this.blitzRunning && !this.blitzFlagged && this.blitzLastTickMs !== null) {
        const dtSec = Math.max(0, (nowMs - this.blitzLastTickMs) / 1000);
        this.blitzLastTickMs = nowMs;
        if (this.blitzTurn === "w") {
          this.blitzWhiteSec = Math.max(0, this.blitzWhiteSec - dtSec);
          if (this.blitzWhiteSec === 0) {
            this.blitzFlagged = "w";
            this.blitzRunning = false;
            this.blitzLastTickMs = null;
            needClockRender = true;
          }
        } else {
          this.blitzBlackSec = Math.max(0, this.blitzBlackSec - dtSec);
          if (this.blitzBlackSec === 0) {
            this.blitzFlagged = "b";
            this.blitzRunning = false;
            this.blitzLastTickMs = null;
            needClockRender = true;
          }
        }
        if (this.isOpen && this.activeTab === "clock" && this.clockMode === "blitz" && !needClockRender) {
          const wEl = this.drawerEl?.querySelector("#mmts-blitz-white-time");
          const bEl = this.drawerEl?.querySelector("#mmts-blitz-black-time");
          if (wEl) wEl.textContent = formatBlitzMMSS(this.blitzWhiteSec);
          if (bEl) bEl.textContent = formatBlitzMMSS(this.blitzBlackSec);
        }
      }

      if (this.visionActive && this.visionEndAtMs !== null) {
        const rem = Math.max(0, Math.ceil((this.visionEndAtMs - nowMs) / 1000));
        this.visionRemainingSec = rem;
        if (rem === 0) {
          this.visionActive = false;
          this.visionEndAtMs = null;
          const acc = this.visionAttempts > 0 ? Math.round((this.visionScore / this.visionAttempts) * 100) : 0;
          this.visionStatus = `Time up! Final score: ${this.visionScore} (${acc}% accuracy).`;
          if (this.isOpen && this.activeTab === "vision") {
            this.renderDrawer();
          }
        } else if (this.isOpen && this.activeTab === "vision") {
          const tEl = this.drawerEl?.querySelector("#mmts-vision-time");
          if (tEl) tEl.textContent = `${rem}s`;
        }
      }

      if (needClockRender && this.isOpen && this.activeTab === "clock") {
        this.renderDrawer();
      }
      this.updateDock();
    }, 250);
  }

  updateTheme() {
    if (this.isOpen) {
      this.renderDrawer();
    }
  }

  updateDock() {
    if (!this.dockTimeEl || !this.dockBadgeEl) return;
    if (this.blitzRunning && !this.blitzFlagged) {
      const activeSec = this.blitzTurn === "w" ? this.blitzWhiteSec : this.blitzBlackSec;
      this.dockTimeEl.textContent = `${this.blitzTurn === "w" ? "W" : "B"} ${formatBlitzMMSS(activeSec)}`;
      this.dockBtn?.classList.add("is-clock-running");
    } else if (this.clockRunning) {
      this.dockTimeEl.textContent = formatClockMMSS(this.clockRemainingSec);
      this.dockBtn?.classList.add("is-clock-running");
    } else {
      this.dockTimeEl.textContent = formatLocalHHMM();
      this.dockBtn?.classList.remove("is-clock-running");
    }
    const solvedCount = this.solvedSet.size;
    if (solvedCount > 0) {
      this.dockBadgeEl.hidden = false;
      this.dockBadgeEl.textContent = `${solvedCount}/${CHESS_PUZZLES.length}`;
    } else {
      this.dockBadgeEl.hidden = true;
      this.dockBadgeEl.textContent = "";
    }
  }

  handleKeyDown(event) {
    if (event.key === "Escape" && this.isOpen) {
      event.preventDefault();
      this.closeDrawer(true);
    }
  }

  toggleDrawer() {
    if (this.isOpen) {
      this.closeDrawer(false);
    } else {
      this.openDrawer();
    }
  }

  openDrawer() {
    if (!this.drawerEl || !this.dockBtn) return;
    this.isOpen = true;
    this.drawerEl.hidden = false;
    this.dockBtn.setAttribute("aria-expanded", "true");
    this.renderDrawer();
    const firstFocusable = this.drawerEl.querySelector("button");
    if (firstFocusable) firstFocusable.focus();
  }

  closeDrawer(restoreFocus = true) {
    if (!this.drawerEl || !this.dockBtn) return;
    this.isOpen = false;
    this.drawerEl.hidden = true;
    this.dockBtn.setAttribute("aria-expanded", "false");
    if (restoreFocus) {
      this.dockBtn.focus();
    }
  }

  // ---------- PLAY VS BOT ----------
  clearBotTimer() {
    if (this.botMoveTimer !== null) {
      window.clearTimeout(this.botMoveTimer);
      this.botMoveTimer = null;
    }
    this.botThinking = false;
  }

  recordGameOutcome(status) {
    if (!status.over || this.gameStatRecorded) return;
    this.gameStatRecorded = true;
    if (status.winner === null) {
      this.gameStats.d += 1;
    } else if (status.winner === this.playerColor) {
      this.gameStats.w += 1;
    } else {
      this.gameStats.l += 1;
    }
    saveStats(this.gameStats);
  }

  startNewGame(side = this.playerColor) {
    this.clearBotTimer();
    this.playerColor = side === "b" ? "b" : "w";
    this.gameFlipped = this.playerColor === "b";
    this.gameState = createGameState();
    this.gameSelected = null;
    this.gameLegalTargets = new Set();
    this.gameStatRecorded = false;
    if (this.playerColor === "b") {
      this.scheduleBotMove();
    }
    if (this.isOpen && this.activeTab === "play") {
      this.renderDrawer();
    }
  }

  scheduleBotMove() {
    const status = getGameStatus(this.gameState);
    if (status.over || this.gameState.turn === this.playerColor) return;
    this.clearBotTimer();
    this.botThinking = true;
    this.botMoveTimer = window.setTimeout(() => {
      this.botMoveTimer = null;
      const liveStatus = getGameStatus(this.gameState);
      if (liveStatus.over || this.gameState.turn === this.playerColor) {
        this.botThinking = false;
        if (this.isOpen && this.activeTab === "play") this.renderDrawer();
        return;
      }
      const chosen = chooseBotMove(this.gameState, this.botLevel);
      if (chosen) {
        const next = applyGameMove(this.gameState, chosen.from, chosen.to, chosen.promo || "q");
        if (next) this.gameState = next;
      }
      this.botThinking = false;
      this.gameSelected = null;
      this.gameLegalTargets = new Set();
      this.recordGameOutcome(getGameStatus(this.gameState));
      if (this.isOpen && this.activeTab === "play") {
        this.renderDrawer();
      }
    }, 150);
  }

  undoGameMove() {
    this.clearBotTimer();
    if (this.gameState.undoStack.length === 0) return;
    let next = undoLastMove(this.gameState);
    // Step back another ply so the player lands on their own turn when possible.
    if (next.turn !== this.playerColor && next.undoStack.length > 0) {
      next = undoLastMove(next);
    }
    this.gameState = next;
    this.gameSelected = null;
    this.gameLegalTargets = new Set();
    this.gameStatRecorded = false;
    if (this.gameState.turn !== this.playerColor) {
      this.scheduleBotMove();
    }
    this.renderDrawer();
  }

  handlePlaySquareClick(square) {
    if (this.botThinking) return;
    const status = getGameStatus(this.gameState);
    if (status.over || this.gameState.turn !== this.playerColor) return;

    const col = FILES.indexOf(square[0]);
    const row = 8 - Number(square[1]);
    const piece = this.gameState.board[row]?.[col] || null;

    if (!this.gameSelected) {
      if (piece && pieceColor(piece) === this.playerColor) {
        this.gameSelected = square;
        this.gameLegalTargets = new Set(getLegalMovesFrom(this.gameState, square).map((m) => m.to));
        this.renderDrawer();
      }
      return;
    }

    if (this.gameSelected === square) {
      this.gameSelected = null;
      this.gameLegalTargets = new Set();
      this.renderDrawer();
      return;
    }

    if (piece && pieceColor(piece) === this.playerColor) {
      this.gameSelected = square;
      this.gameLegalTargets = new Set(getLegalMovesFrom(this.gameState, square).map((m) => m.to));
      this.renderDrawer();
      return;
    }

    if (this.gameLegalTargets.has(square)) {
      const next = applyGameMove(this.gameState, this.gameSelected, square, "q");
      if (next) {
        this.gameState = next;
        this.gameSelected = null;
        this.gameLegalTargets = new Set();
        const afterStatus = getGameStatus(this.gameState);
        this.recordGameOutcome(afterStatus);
        if (!afterStatus.over) {
          this.scheduleBotMove();
        }
        this.renderDrawer();
      }
      return;
    }

    this.gameSelected = null;
    this.gameLegalTargets = new Set();
    this.renderDrawer();
  }

  // ---------- TACTICS ----------
  getFilteredIndices() {
    const out = [];
    for (let i = 0; i < CHESS_PUZZLES.length; i += 1) {
      if (this.tacticsFilter === "unsolved" && this.solvedSet.has(CHESS_PUZZLES[i].id)) continue;
      out.push(i);
    }
    return out.length > 0 ? out : CHESS_PUZZLES.map((_, i) => i);
  }

  loadPuzzle(index) {
    const safeIdx = ((index % CHESS_PUZZLES.length) + CHESS_PUZZLES.length) % CHESS_PUZZLES.length;
    this.puzzleIndex = safeIdx;
    const puzzle = CHESS_PUZZLES[safeIdx];
    this.boardState = parseFenBoard(puzzle.fen);
    this.selectedSquare = null;
    this.tacticsLegalTargets = new Set();
    this.hintShown = false;
    this.solvedCurrent = false;
    this.solvedToSquare = null;
    this.statusKind = "info";
    this.statusMessage = `${puzzle.turn === "w" ? "White" : "Black"} to move. Find mate in 1.`;
  }

  stepPuzzle(delta) {
    const list = this.getFilteredIndices();
    const pos = list.indexOf(this.puzzleIndex);
    const nextPos = pos < 0 ? 0 : (pos + delta + list.length) % list.length;
    this.loadPuzzle(list[nextPos]);
    this.renderDrawer();
  }

  shufflePuzzle() {
    const unsolved = [];
    for (let i = 0; i < CHESS_PUZZLES.length; i += 1) {
      if (!this.solvedSet.has(CHESS_PUZZLES[i].id) && i !== this.puzzleIndex) {
        unsolved.push(i);
      }
    }
    const pool =
      unsolved.length > 0
        ? unsolved
        : CHESS_PUZZLES.map((_, i) => i).filter((i) => i !== this.puzzleIndex);
    const chosen = pool[Math.floor(Math.random() * pool.length)] ?? 0;
    this.loadPuzzle(chosen);
    this.renderDrawer();
  }

  handleTacticsSquareClick(square) {
    const puzzle = CHESS_PUZZLES[this.puzzleIndex];
    if (this.solvedCurrent) return;
    const col = FILES.indexOf(square[0]);
    const row = 8 - Number(square[1]);
    const piece = this.boardState[row]?.[col] || null;

    if (!this.selectedSquare) {
      if (piece && pieceColor(piece) === puzzle.turn) {
        this.selectedSquare = square;
        this.tacticsLegalTargets = new Set(getPuzzleLegalTargets(this.boardState, square, puzzle.turn));
        this.statusKind = "info";
        this.statusMessage = `Selected ${describePiece(piece)} on ${square}. Choose destination.`;
        this.renderDrawer();
      }
      return;
    }

    if (this.selectedSquare === square) {
      this.selectedSquare = null;
      this.tacticsLegalTargets = new Set();
      this.statusKind = "info";
      this.statusMessage = `${puzzle.turn === "w" ? "White" : "Black"} to move. Find mate in 1.`;
      this.renderDrawer();
      return;
    }

    if (piece && pieceColor(piece) === puzzle.turn) {
      this.selectedSquare = square;
      this.tacticsLegalTargets = new Set(getPuzzleLegalTargets(this.boardState, square, puzzle.turn));
      this.statusKind = "info";
      this.statusMessage = `Selected ${describePiece(piece)} on ${square}. Choose destination.`;
      this.renderDrawer();
      return;
    }

    const fromSq = this.selectedSquare;
    const result = evaluatePuzzleMove(puzzle, fromSq, square);
    if (result.solved) {
      const fCol = FILES.indexOf(fromSq[0]);
      const fRow = 8 - Number(fromSq[1]);
      this.boardState[row][col] = this.boardState[fRow][fCol];
      this.boardState[fRow][fCol] = null;
      this.selectedSquare = null;
      this.tacticsLegalTargets = new Set();
      this.solvedCurrent = true;
      this.solvedToSquare = result.toSq || square;
      this.statusKind = "success";
      this.statusMessage = result.reason;
      this.tacticsStreak += 1;
      this.solvedSet.add(puzzle.id);
      saveSolvedSet(this.solvedSet);
      this.updateDock();
    } else {
      this.selectedSquare = null;
      this.tacticsLegalTargets = new Set();
      this.tacticsStreak = 0;
      this.statusKind = "error";
      this.statusMessage = result.reason;
    }
    this.renderDrawer();
  }

  // ---------- VISION DRILL ----------
  startVision() {
    this.visionActive = true;
    this.visionRemainingSec = 30;
    this.visionEndAtMs = Date.now() + 30_000;
    this.visionScore = 0;
    this.visionAttempts = 0;
    this.visionTarget = pickRandomSquare(this.visionTarget);
    this.visionLastFlashSq = null;
    this.visionLastFlashKind = null;
    this.visionStatus = `Click ${this.visionTarget}!`;
    this.renderDrawer();
  }

  stopVision() {
    this.visionActive = false;
    this.visionEndAtMs = null;
    if (this.visionFlashTimer !== null) {
      window.clearTimeout(this.visionFlashTimer);
      this.visionFlashTimer = null;
    }
    this.visionLastFlashSq = null;
    this.visionLastFlashKind = null;
    this.visionStatus = "Stopped. Press Start to train square coordinates.";
    if (this.isOpen && this.activeTab === "vision") {
      this.renderDrawer();
    }
  }

  handleVisionSquareClick(square) {
    if (!this.visionActive) return;
    this.visionAttempts += 1;
    if (this.visionFlashTimer !== null) {
      window.clearTimeout(this.visionFlashTimer);
      this.visionFlashTimer = null;
    }
    if (square === this.visionTarget) {
      this.visionScore += 1;
      if (this.visionScore > this.visionBest) {
        this.visionBest = this.visionScore;
        saveVisionBest(this.visionBest);
      }
      this.visionLastFlashSq = square;
      this.visionLastFlashKind = "hit";
      const next = pickRandomSquare(this.visionTarget);
      this.visionTarget = next;
      this.visionStatus = `Hit ${square}! Next: ${next}`;
    } else {
      this.visionLastFlashSq = square;
      this.visionLastFlashKind = "miss";
      this.visionStatus = `Clicked ${square}. Target is ${this.visionTarget}.`;
    }
    this.renderDrawer();
    this.visionFlashTimer = window.setTimeout(() => {
      this.visionFlashTimer = null;
      this.visionLastFlashSq = null;
      this.visionLastFlashKind = null;
      if (this.isOpen && this.activeTab === "vision") {
        this.drawerEl
          ?.querySelectorAll(".is-vision-hit, .is-vision-miss")
          .forEach((el) => el.classList.remove("is-vision-hit", "is-vision-miss"));
      }
    }, 320);
  }

  // ---------- 2P BLITZ CLOCK ----------
  startBlitz() {
    if (this.blitzFlagged || this.blitzRunning) return;
    this.blitzStarted = true;
    this.blitzRunning = true;
    this.blitzLastTickMs = Date.now();
    this.updateDock();
    this.renderDrawer();
  }

  pressBlitzPad(side) {
    if (this.blitzFlagged) return;
    if (!this.blitzStarted) {
      // Standard chess clock: pressing Black's pad (or Start) begins White's clock with 0 moves and no increment.
      if (side === "b" || side === "w") {
        this.startBlitz();
      }
      return;
    }
    if (!this.blitzRunning || side !== this.blitzTurn) return;
    if (side === "w") {
      this.blitzWhiteSec += this.blitzIncSec;
      this.blitzWhiteMoves += 1;
      this.blitzTurn = "b";
    } else {
      this.blitzBlackSec += this.blitzIncSec;
      this.blitzBlackMoves += 1;
      this.blitzTurn = "w";
    }
    this.blitzLastTickMs = Date.now();
    this.updateDock();
    this.renderDrawer();
  }

  resetBlitz(baseSec = this.blitzBaseSec, incSec = this.blitzIncSec, presetId = this.blitzPresetId) {
    this.blitzPresetId = presetId;
    this.blitzBaseSec = baseSec;
    this.blitzIncSec = incSec;
    this.blitzWhiteSec = baseSec;
    this.blitzBlackSec = baseSec;
    this.blitzTurn = "w";
    this.blitzRunning = false;
    this.blitzStarted = false;
    this.blitzFlagged = null;
    this.blitzLastTickMs = null;
    this.blitzWhiteMoves = 0;
    this.blitzBlackMoves = 0;
    this.updateDock();
    if (this.isOpen && this.activeTab === "clock") {
      this.renderDrawer();
    }
  }

  // ---------- FOCUS PRESERVATION ----------
  captureFocusSelector() {
    const el = document.activeElement;
    if (!el || !this.drawerEl || !this.drawerEl.contains(el)) return null;
    if (el.id) return `#${el.id}`;
    for (const attr of ["data-sq", "data-min", "data-diff", "data-side", "data-clock-mode", "data-blitz", "data-tactics-filter"]) {
      const val = el.getAttribute(attr);
      if (val !== null) return `[${attr}="${val}"]`;
    }
    return null;
  }

  restoreFocusSelector(selector) {
    if (!selector || !this.drawerEl || !this.isOpen) return;
    const target = this.drawerEl.querySelector(selector);
    if (target && !target.disabled && typeof target.focus === "function") {
      target.focus();
      return;
    }
    const fallback = this.drawerEl.querySelector(
      "#mmts-play-new, #mmts-chess-next, #mmts-vision-toggle, #mmts-blitz-pause, button:not([disabled])",
    );
    if (fallback && typeof fallback.focus === "function") {
      fallback.focus();
    }
  }

  renderBoardSquares({ board, flipped, selectedSq, legalTargets, lastMove, checkSq, hintSq, solvedSq, showLabels, flashSq, flashKind }) {
    const rowsOrder = flipped ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7];
    const colsOrder = flipped ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7];
    const out = [];
    for (let ri = 0; ri < 8; ri += 1) {
      const r = rowsOrder[ri];
      for (let ci = 0; ci < 8; ci += 1) {
        const c = colsOrder[ci];
        const sq = coordsToSquare(r, c);
        const isLight = (r + c) % 2 === 0;
        const piece = board ? board[r][c] : null;
        const isSelected = selectedSq === sq;
        const isHint = hintSq === sq;
        const isSolvedTarget = solvedSq === sq;
        const isLastFrom = lastMove?.from === sq;
        const isLastTo = lastMove?.to === sq;
        const isCheck = checkSq === sq;
        const isLegal = legalTargets && legalTargets.has(sq);
        const isFlashHit = flashSq === sq && flashKind === "hit";
        const isFlashMiss = flashSq === sq && flashKind === "miss";
        const classes = ["mmts-sq", isLight ? "is-light" : "is-dark"];
        if (isLastFrom) classes.push("is-last-from");
        if (isLastTo) classes.push("is-last-to");
        if (isCheck) classes.push("is-in-check");
        if (isSelected) classes.push("is-selected");
        if (isHint) classes.push("is-hint");
        if (isSolvedTarget) classes.push("is-solved-target");
        if (isLegal) classes.push(piece ? "is-legal-capture" : "is-legal-dot");
        if (isFlashHit) classes.push("is-vision-hit");
        if (isFlashMiss) classes.push("is-vision-miss");

        const rankLabel = showLabels && ci === 0 ? `<span class="mmts-sq-rank" aria-hidden="true">${8 - r}</span>` : "";
        const fileLabel = showLabels && ri === 7 ? `<span class="mmts-sq-file" aria-hidden="true">${FILES[c]}</span>` : "";
        const label = showLabels
          ? piece
            ? `${sq}: ${describePiece(piece)}`
            : `${sq}: empty`
          : "Board square";
        out.push(`
          <button
            type="button"
            class="${classes.join(" ")}"
            data-sq="${sq}"
            aria-label="${label}"
            aria-pressed="${isSelected ? "true" : "false"}"
          >${rankLabel}${fileLabel}${renderPieceSvg(piece)}</button>
        `);
      }
    }
    return out.join("");
  }

  renderDrawer() {
    if (!this.drawerEl) return;
    const prevFocus = this.captureFocusSelector();

    const headerHtml = `
      <div class="mmts-drawer__header">
        <div class="mmts-drawer__title">
          <span class="mmts-drawer__glyph">${knightGlyphSvg(16)}</span>
          <span>Grandmaster Studio</span>
        </div>
        <button type="button" class="mmts-icon-btn" id="mmts-chess-close" aria-label="Close Grandmaster Studio">
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg>
        </button>
      </div>
      <div class="mmts-tabs mmts-tabs--4" role="tablist" aria-label="Grandmaster Studio tools">
        <button type="button" role="tab" id="mmts-tab-play" aria-controls="mmts-chess-panel" class="mmts-tab ${this.activeTab === "play" ? "is-active" : ""}" aria-selected="${this.activeTab === "play" ? "true" : "false"}">Play</button>
        <button type="button" role="tab" id="mmts-tab-tactics" aria-controls="mmts-chess-panel" class="mmts-tab ${this.activeTab === "tactics" ? "is-active" : ""}" aria-selected="${this.activeTab === "tactics" ? "true" : "false"}">Tactics</button>
        <button type="button" role="tab" id="mmts-tab-vision" aria-controls="mmts-chess-panel" class="mmts-tab ${this.activeTab === "vision" ? "is-active" : ""}" aria-selected="${this.activeTab === "vision" ? "true" : "false"}">Vision</button>
        <button type="button" role="tab" id="mmts-tab-clock" aria-controls="mmts-chess-panel" class="mmts-tab ${this.activeTab === "clock" ? "is-active" : ""}" aria-selected="${this.activeTab === "clock" ? "true" : "false"}">Clock</button>
      </div>
    `;

    let bodyHtml = "";
    if (this.activeTab === "play") {
      const status = getGameStatus(this.gameState);
      const cap = getCapturedAndMaterial(this.gameState);
      const checkSq = findCheckedKingSquare(this.gameState.board, this.gameState.turn);
      const movesText = formatMoveHistory(this.gameState.history);
      const capW = cap.whiteCaptured.map((k) => CAPTURED_GLYPHS[k] || "").join("");
      const capB = cap.blackCaptured.map((k) => CAPTURED_GLYPHS[k] || "").join("");
      const matText =
        cap.diff === 0 ? "Equal" : cap.diff > 0 ? `W +${cap.diff}` : `B +${Math.abs(cap.diff)}`;

      const diffBtns = Object.entries(BOT_LEVELS)
        .map(
          ([key, cfg]) =>
            `<button type="button" class="mmts-seg-btn${this.botLevel === key ? " is-active" : ""}" data-diff="${key}" aria-pressed="${this.botLevel === key ? "true" : "false"}">${cfg.label}</button>`,
        )
        .join("");

      const statusKind = status.over ? "success" : status.inCheck ? "error" : "info";
      const statusMsg = this.botThinking ? "Bot thinking..." : status.reason;

      bodyHtml = `
        <div class="mmts-drawer__body" id="mmts-chess-panel" role="tabpanel" aria-labelledby="mmts-tab-play">
          <div class="mmts-puzzle-meta">
            <div class="mmts-seg-row mmts-seg-row--compact" role="group" aria-label="Bot difficulty">${diffBtns}</div>
            <span class="mmts-turn-tag">${this.gameStats.w}W · ${this.gameStats.d}D · ${this.gameStats.l}L</span>
          </div>
          <div class="mmts-play-side-row">
            <div class="mmts-seg-row mmts-seg-row--compact" role="group" aria-label="Play as">
              <button type="button" class="mmts-seg-btn${this.playerColor === "w" ? " is-active" : ""}" data-side="w" aria-pressed="${this.playerColor === "w" ? "true" : "false"}">White</button>
              <button type="button" class="mmts-seg-btn${this.playerColor === "b" ? " is-active" : ""}" data-side="b" aria-pressed="${this.playerColor === "b" ? "true" : "false"}">Black</button>
            </div>
            <span class="mmts-captured-bar" aria-label="Material advantage">${capW || capB ? `${capW}${capW && capB ? " | " : ""}${capB} · ` : ""}${matText}</span>
          </div>
          <div class="mmts-board" role="group" aria-label="Playable chessboard vs bot">
            ${this.renderBoardSquares({
              board: this.gameState.board,
              flipped: this.gameFlipped,
              selectedSq: this.gameSelected,
              legalTargets: this.gameLegalTargets,
              lastMove: this.gameState.lastMove,
              checkSq,
              showLabels: true,
            })}
          </div>
          <div class="mmts-status mmts-status--${statusKind}" role="status" aria-live="polite">${statusMsg}</div>
          <div class="mmts-moves-strip" aria-label="Move history">${movesText || "Make your opening move."}</div>
          <div class="mmts-btn-row">
            <button type="button" class="mmts-btn" id="mmts-play-undo"${this.gameState.undoStack.length === 0 ? " disabled" : ""}>Undo</button>
            <button type="button" class="mmts-btn" id="mmts-play-flip">Flip</button>
            <button type="button" class="mmts-btn mmts-btn--primary" id="mmts-play-new">New Game</button>
          </div>
        </div>
      `;
    } else if (this.activeTab === "tactics") {
      const puzzle = CHESS_PUZZLES[this.puzzleIndex];
      const isSolvedEver = this.solvedSet.has(puzzle.id);
      const flipped = puzzle.turn === "b";
      bodyHtml = `
        <div class="mmts-drawer__body" id="mmts-chess-panel" role="tabpanel" aria-labelledby="mmts-tab-tactics">
          <div class="mmts-puzzle-meta">
            <div>
              <div class="mmts-puzzle-title">${puzzle.title}</div>
              <div class="mmts-puzzle-sub">#${this.puzzleIndex + 1}/${CHESS_PUZZLES.length} · ${puzzle.motif}${isSolvedEver ? " · Solved" : ""}</div>
            </div>
            <span class="mmts-turn-tag">${this.solvedSet.size}/${CHESS_PUZZLES.length} · Streak ${this.tacticsStreak}</span>
          </div>
          <div class="mmts-seg-row" role="group" aria-label="Puzzle filter">
            <button type="button" class="mmts-seg-btn${this.tacticsFilter === "all" ? " is-active" : ""}" data-tactics-filter="all" aria-pressed="${this.tacticsFilter === "all" ? "true" : "false"}">All (${CHESS_PUZZLES.length})</button>
            <button type="button" class="mmts-seg-btn${this.tacticsFilter === "unsolved" ? " is-active" : ""}" data-tactics-filter="unsolved" aria-pressed="${this.tacticsFilter === "unsolved" ? "true" : "false"}">Unsolved (${Math.max(0, CHESS_PUZZLES.length - this.solvedSet.size)})</button>
          </div>
          <div class="mmts-board" role="group" aria-label="Chessboard for ${puzzle.title}">
            ${this.renderBoardSquares({
              board: this.boardState,
              flipped,
              selectedSq: this.selectedSquare,
              legalTargets: this.tacticsLegalTargets,
              hintSq: this.hintShown ? puzzle.from : null,
              solvedSq: this.solvedCurrent ? this.solvedToSquare || puzzle.to : null,
              showLabels: true,
            })}
          </div>
          <div class="mmts-status mmts-status--${this.statusKind}" role="status" aria-live="polite">
            ${this.statusMessage}${this.hintShown ? ` Hint: ${puzzle.hint}` : ""}
          </div>
          <div class="mmts-btn-row">
            <button type="button" class="mmts-btn" id="mmts-chess-prev">Prev</button>
            <button type="button" class="mmts-btn" id="mmts-chess-hint">${this.hintShown ? "Hint On" : "Hint"}</button>
            <button type="button" class="mmts-btn" id="mmts-chess-shuffle">Shuffle</button>
            <button type="button" class="mmts-btn mmts-btn--primary" id="mmts-chess-next">Next</button>
          </div>
        </div>
      `;
    } else if (this.activeTab === "vision") {
      const acc = this.visionAttempts > 0 ? Math.round((this.visionScore / this.visionAttempts) * 100) : 0;
      bodyHtml = `
        <div class="mmts-drawer__body" id="mmts-chess-panel" role="tabpanel" aria-labelledby="mmts-tab-vision">
          <div class="mmts-vision-bar">
            <div class="mmts-vision-target">${this.visionActive ? `Find <strong>${this.visionTarget}</strong>` : "Coordinate Drill"}</div>
            <div class="mmts-vision-meta">
              <span id="mmts-vision-time">${this.visionRemainingSec}s</span>
              <span>Score ${this.visionScore}</span>
              <span>Best ${this.visionBest}</span>
            </div>
          </div>
          <div class="mmts-board" role="group" aria-label="Coordinate vision trainer board">
            ${this.renderBoardSquares({
              board: null,
              flipped: this.visionFlipped,
              showLabels: this.visionShowLabels,
              flashSq: this.visionLastFlashSq,
              flashKind: this.visionLastFlashKind,
            })}
          </div>
          <div class="mmts-status mmts-status--info" role="status" aria-live="polite">
            ${this.visionStatus}${this.visionAttempts > 0 ? ` (${acc}% acc)` : ""}
          </div>
          <div class="mmts-btn-row">
            <button type="button" class="mmts-btn mmts-btn--primary" id="mmts-vision-toggle">${this.visionActive ? "Stop" : "Start 30s"}</button>
            <button type="button" class="mmts-btn" id="mmts-vision-labels">Labels: ${this.visionShowLabels ? "On" : "Off"}</button>
            <button type="button" class="mmts-btn" id="mmts-vision-side">${this.visionFlipped ? "Black" : "White"}</button>
          </div>
        </div>
      `;
    } else {
      const modeSwitch = `
        <div class="mmts-seg-row" role="group" aria-label="Clock mode">
          <button type="button" class="mmts-seg-btn${this.clockMode === "focus" ? " is-active" : ""}" data-clock-mode="focus" aria-pressed="${this.clockMode === "focus" ? "true" : "false"}">Focus</button>
          <button type="button" class="mmts-seg-btn${this.clockMode === "blitz" ? " is-active" : ""}" data-clock-mode="blitz" aria-pressed="${this.clockMode === "blitz" ? "true" : "false"}">2P Blitz</button>
        </div>
      `;
      if (this.clockMode === "focus") {
        const presetButtons = FOCUS_PRESETS_MIN.map((m) => {
          const active = this.clockDurationSec === m * 60;
          return `<button type="button" class="mmts-seg-btn${active ? " is-active" : ""}" data-min="${m}" aria-pressed="${active ? "true" : "false"}">${m}m</button>`;
        }).join("");
        bodyHtml = `
          <div class="mmts-drawer__body" id="mmts-chess-panel" role="tabpanel" aria-labelledby="mmts-tab-clock">
            ${modeSwitch}
            <div class="mmts-clock-face">
              <div class="mmts-clock-label">${this.clockDone ? "Time complete" : this.clockRunning ? "Focus clock running" : "Ready"}</div>
              <div class="mmts-clock-readout" id="mmts-clock-readout">${formatClockMMSS(this.clockRemainingSec)}</div>
              <div class="mmts-clock-sub">Mirrors to the corner DGT clock while running.</div>
            </div>
            <div class="mmts-seg-row" role="group" aria-label="Clock presets">${presetButtons}</div>
            <div class="mmts-btn-row">
              <button type="button" class="mmts-btn mmts-btn--primary" id="mmts-clock-toggle">${this.clockRunning ? "Pause" : this.clockRemainingSec === 0 ? "Restart" : "Start"}</button>
              <button type="button" class="mmts-btn" id="mmts-clock-reset">Reset</button>
            </div>
          </div>
        `;
      } else {
        const blitzPresets = BLITZ_PRESETS.map((p) => {
          const active = this.blitzPresetId === p.id;
          return `<button type="button" class="mmts-seg-btn${active ? " is-active" : ""}" data-blitz="${p.id}" aria-pressed="${active ? "true" : "false"}">${p.label}</button>`;
        }).join("");
        const bState =
          this.blitzFlagged === "b"
            ? "Flagged"
            : this.blitzRunning && this.blitzTurn === "b"
              ? "Active (tap)"
              : !this.blitzStarted
                ? "Tap to start White"
                : "Waiting";
        const wState =
          this.blitzFlagged === "w"
            ? "Flagged"
            : this.blitzRunning && this.blitzTurn === "w"
              ? "Active (tap)"
              : !this.blitzStarted
                ? "White ready"
                : "Waiting";
        bodyHtml = `
          <div class="mmts-drawer__body" id="mmts-chess-panel" role="tabpanel" aria-labelledby="mmts-tab-clock">
            ${modeSwitch}
            <div class="mmts-seg-row" role="group" aria-label="Blitz time controls">${blitzPresets}</div>
            <div class="mmts-blitz-stack">
              <button type="button" id="mmts-blitz-black" class="mmts-blitz-pad${this.blitzTurn === "b" && this.blitzRunning ? " is-active" : ""}${this.blitzFlagged === "b" ? " is-flagged" : ""}">
                <span class="mmts-blitz-meta"><span>Black</span><span>${bState} · ${this.blitzBlackMoves} moves</span></span>
                <strong class="mmts-blitz-time" id="mmts-blitz-black-time">${formatBlitzMMSS(this.blitzBlackSec)}</strong>
              </button>
              <button type="button" id="mmts-blitz-white" class="mmts-blitz-pad${this.blitzTurn === "w" && this.blitzRunning ? " is-active" : ""}${this.blitzFlagged === "w" ? " is-flagged" : ""}">
                <span class="mmts-blitz-meta"><span>White</span><span>${wState} · ${this.blitzWhiteMoves} moves</span></span>
                <strong class="mmts-blitz-time" id="mmts-blitz-white-time">${formatBlitzMMSS(this.blitzWhiteSec)}</strong>
              </button>
            </div>
            <div class="mmts-btn-row">
              <button type="button" class="mmts-btn mmts-btn--primary" id="mmts-blitz-pause"${this.blitzFlagged ? " disabled" : ""}>${this.blitzRunning ? "Pause" : this.blitzStarted ? "Resume" : "Start"}</button>
              <button type="button" class="mmts-btn" id="mmts-blitz-reset">Reset</button>
            </div>
          </div>
        `;
      }
    }

    this.drawerEl.innerHTML = `${headerHtml}${bodyHtml}`;

    this.drawerEl.querySelector("#mmts-chess-close")?.addEventListener("click", () => this.closeDrawer(true));
    for (const tab of ["play", "tactics", "vision", "clock"]) {
      this.drawerEl.querySelector(`#mmts-tab-${tab}`)?.addEventListener("click", () => {
        if (this.activeTab !== tab) {
          this.activeTab = tab;
          this.renderDrawer();
        }
      });
    }

    if (this.activeTab === "play") {
      this.drawerEl.querySelectorAll("[data-diff]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const level = btn.getAttribute("data-diff");
          if (!level || !BOT_LEVELS[level]) return;
          this.botLevel = level;
          this.renderDrawer();
        });
      });
      this.drawerEl.querySelectorAll("[data-side]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const side = btn.getAttribute("data-side");
          if (side === "w" || side === "b") {
            this.startNewGame(side);
          }
        });
      });
      this.drawerEl.querySelectorAll(".mmts-sq").forEach((btn) => {
        btn.addEventListener("click", () => this.handlePlaySquareClick(btn.getAttribute("data-sq")));
      });
      this.drawerEl.querySelector("#mmts-play-undo")?.addEventListener("click", () => this.undoGameMove());
      this.drawerEl.querySelector("#mmts-play-flip")?.addEventListener("click", () => {
        this.gameFlipped = !this.gameFlipped;
        this.renderDrawer();
      });
      this.drawerEl.querySelector("#mmts-play-new")?.addEventListener("click", () => this.startNewGame(this.playerColor));
    } else if (this.activeTab === "tactics") {
      this.drawerEl.querySelectorAll("[data-tactics-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const f = btn.getAttribute("data-tactics-filter");
          if (f !== "all" && f !== "unsolved") return;
          this.tacticsFilter = f;
          const allowed = this.getFilteredIndices();
          if (!allowed.includes(this.puzzleIndex)) {
            this.loadPuzzle(allowed[0]);
          }
          this.renderDrawer();
        });
      });
      this.drawerEl.querySelectorAll(".mmts-sq").forEach((btn) => {
        btn.addEventListener("click", () => this.handleTacticsSquareClick(btn.getAttribute("data-sq")));
      });
      this.drawerEl.querySelector("#mmts-chess-prev")?.addEventListener("click", () => this.stepPuzzle(-1));
      this.drawerEl.querySelector("#mmts-chess-next")?.addEventListener("click", () => this.stepPuzzle(1));
      this.drawerEl.querySelector("#mmts-chess-shuffle")?.addEventListener("click", () => this.shufflePuzzle());
      this.drawerEl.querySelector("#mmts-chess-hint")?.addEventListener("click", () => {
        this.hintShown = true;
        this.renderDrawer();
      });
    } else if (this.activeTab === "vision") {
      this.drawerEl.querySelectorAll(".mmts-sq").forEach((btn) => {
        btn.addEventListener("click", () => this.handleVisionSquareClick(btn.getAttribute("data-sq")));
      });
      this.drawerEl.querySelector("#mmts-vision-toggle")?.addEventListener("click", () => {
        if (this.visionActive) this.stopVision();
        else this.startVision();
      });
      this.drawerEl.querySelector("#mmts-vision-labels")?.addEventListener("click", () => {
        this.visionShowLabels = !this.visionShowLabels;
        this.renderDrawer();
      });
      this.drawerEl.querySelector("#mmts-vision-side")?.addEventListener("click", () => {
        this.visionFlipped = !this.visionFlipped;
        this.renderDrawer();
      });
    } else {
      this.drawerEl.querySelectorAll("[data-clock-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const m = btn.getAttribute("data-clock-mode");
          if (m !== "focus" && m !== "blitz") return;
          this.clockMode = m;
          this.renderDrawer();
        });
      });
      if (this.clockMode === "focus") {
        this.drawerEl.querySelectorAll("[data-min]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const mins = Number(btn.getAttribute("data-min"));
            if (!Number.isFinite(mins) || mins <= 0) return;
            this.clockRunning = false;
            this.clockEndAtMs = null;
            this.clockDone = false;
            this.clockDurationSec = mins * 60;
            this.clockRemainingSec = mins * 60;
            this.updateDock();
            this.renderDrawer();
          });
        });
        this.drawerEl.querySelector("#mmts-clock-toggle")?.addEventListener("click", () => {
          if (this.clockRunning) {
            this.clockRunning = false;
            this.clockEndAtMs = null;
          } else {
            if (this.clockRemainingSec === 0) {
              this.clockRemainingSec = this.clockDurationSec;
            }
            this.clockDone = false;
            this.clockRunning = true;
            this.clockEndAtMs = Date.now() + this.clockRemainingSec * 1000;
          }
          this.updateDock();
          this.renderDrawer();
        });
        this.drawerEl.querySelector("#mmts-clock-reset")?.addEventListener("click", () => {
          this.clockRunning = false;
          this.clockEndAtMs = null;
          this.clockDone = false;
          this.clockRemainingSec = this.clockDurationSec;
          this.updateDock();
          this.renderDrawer();
        });
      } else {
        this.drawerEl.querySelectorAll("[data-blitz]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-blitz");
            const preset = BLITZ_PRESETS.find((p) => p.id === id);
            if (!preset) return;
            this.resetBlitz(preset.baseSec, preset.incSec, preset.id);
          });
        });
        this.drawerEl.querySelector("#mmts-blitz-black")?.addEventListener("click", () => this.pressBlitzPad("b"));
        this.drawerEl.querySelector("#mmts-blitz-white")?.addEventListener("click", () => this.pressBlitzPad("w"));
        this.drawerEl.querySelector("#mmts-blitz-pause")?.addEventListener("click", () => {
          if (this.blitzFlagged) return;
          if (!this.blitzStarted) {
            this.startBlitz();
            return;
          }
          if (this.blitzRunning) {
            this.blitzRunning = false;
            this.blitzLastTickMs = null;
          } else {
            this.blitzRunning = true;
            this.blitzLastTickMs = Date.now();
          }
          this.updateDock();
          this.renderDrawer();
        });
        this.drawerEl.querySelector("#mmts-blitz-reset")?.addEventListener("click", () => this.resetBlitz());
      }
    }

    this.restoreFocusSelector(prevFocus);
  }

  destroy() {
    this.clearBotTimer();
    if (this.visionFlashTimer !== null) {
      window.clearTimeout(this.visionFlashTimer);
      this.visionFlashTimer = null;
    }
    if (this.tickTimer !== null) {
      window.clearInterval(this.tickTimer);
      this.tickTimer = null;
    }
    document.removeEventListener("keydown", this.onKeyDownBound);
    this.dockEl?.remove();
    this.drawerEl?.remove();
    this.dockEl = null;
    this.dockBtn = null;
    this.dockTimeEl = null;
    this.dockBadgeEl = null;
    this.drawerEl = null;
    this.isOpen = false;
  }
}


// --- christmas-widget.js ---

const DEFAULT_XMAS_PREFS = {
  snowMode: "gentle", // "gentle" | "blizzard" | "paused"
  garlandMode: "twinkle", // "twinkle" | "steady" | "off"
  snowCapsOn: true,
  hearthOn: false,
};

function loadXmasPrefs() {
  try {
    const raw = window.localStorage.getItem(XMAS_PREFS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_XMAS_PREFS };
    const parsed = JSON.parse(raw);
    return {
      snowMode:
        parsed?.snowMode === "blizzard" || parsed?.snowMode === "paused" ? parsed.snowMode : "gentle",
      garlandMode:
        parsed?.garlandMode === "steady" || parsed?.garlandMode === "off" ? parsed.garlandMode : "twinkle",
      snowCapsOn: parsed?.snowCapsOn !== false,
      hearthOn: parsed?.hearthOn === true,
    };
  } catch {
    return { ...DEFAULT_XMAS_PREFS };
  }
}

function saveXmasPrefs(prefs) {
  try {
    window.localStorage.setItem(XMAS_PREFS_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage restriction.
  }
}
function computeHolidayCountdown(nowDate = new Date()) {
  const year = nowDate.getFullYear();
  const month = nowDate.getMonth();
  const day = nowDate.getDate();

  const isChristmasDay = month === 11 && day === 25;
  const isNewYearsDay = month === 0 && day === 1;

  let nextChristmas = new Date(year, 11, 25, 0, 0, 0, 0);
  if (nowDate >= nextChristmas && !isChristmasDay) {
    nextChristmas = new Date(year + 1, 11, 25, 0, 0, 0, 0);
  }
  const xmasMs = Math.max(0, nextChristmas.getTime() - nowDate.getTime());
  const xmasDays = Math.floor(xmasMs / 86_400_000);
  const xmasHours = Math.floor((xmasMs % 86_400_000) / 3_600_000);

  let nextNewYear = new Date(year + 1, 0, 1, 0, 0, 0, 0);
  if (isNewYearsDay) {
    nextNewYear = new Date(year, 0, 1, 0, 0, 0, 0);
  }
  const nyMs = Math.max(0, nextNewYear.getTime() - nowDate.getTime());
  const nyDays = Math.floor(nyMs / 86_400_000);
  const nyHours = Math.floor((nyMs % 86_400_000) / 3_600_000);

  return {
    isChristmasDay,
    isNewYearsDay,
    xmasDays,
    xmasHours,
    nyDays,
    nyHours,
    dockLabel: isChristmasDay
      ? "Dec 25"
      : xmasDays === 0
        ? `Xmas ${xmasHours}h`
        : xmasDays <= 45
          ? `Xmas ${xmasDays}d`
          : isNewYearsDay
            ? "Jan 1"
            : nyDays === 0
              ? `NY ${nyHours}h`
              : `NY ${nyDays}d`,
  };
}

function snowflakeGlyphSvg(size = 16) {
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"/><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5M4.5 9.5L7 12l-2.5 2.5M19.5 9.5L17 12l2.5 2.5"/></svg>`;
}

function pauseGlyphSvg() {
  return '<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true" fill="currentColor"><rect x="3" y="2.5" width="3.5" height="11" rx="1"/><rect x="9.5" y="2.5" width="3.5" height="11" rx="1"/></svg>';
}

function playGlyphSvg() {
  return '<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true" fill="currentColor"><path d="M4 2.5l9 5.5-9 5.5z"/></svg>';
}

function buildGarlandMarkup() {
  // Repeating inline SVG evergreen pine sprigs, holly berries, and warm fairy bulbs.
  const tile = `
    <svg class="mmts-garland-tile" viewBox="0 0 180 13" width="180" height="13" aria-hidden="true">
      <path d="M0 2 Q 45 9 90 2 T 180 2" fill="none" stroke="#184737" stroke-width="3" stroke-linecap="round"/>
      <path d="M10 3 l-4 5 M20 4 l-3 6 M32 5 l-2 5 M44 5 l2 5 M56 4 l4 5 M70 3 l4 4 M102 3 l-4 5 M116 4 l-4 5 M130 5 l-2 5 M144 5 l2 5 M158 4 l4 5 M170 3 l4 4" stroke="#24634C" stroke-width="1.6" stroke-linecap="round"/>
      <circle class="mmts-garland-berry" cx="48" cy="5.5" r="1.7" fill="#C42B40"/>
      <circle class="mmts-garland-berry" cx="52" cy="7" r="1.4" fill="#A92237"/>
      <circle class="mmts-garland-berry" cx="136" cy="5.5" r="1.7" fill="#C42B40"/>
      <circle class="mmts-garland-bulb mmts-garland-bulb--a" cx="24" cy="8" r="2.0" fill="#F8D27A"/>
      <circle class="mmts-garland-bulb mmts-garland-bulb--b" cx="72" cy="7" r="1.9" fill="#F29E4C"/>
      <circle class="mmts-garland-bulb mmts-garland-bulb--c" cx="114" cy="8" r="2.0" fill="#F8D27A"/>
      <circle class="mmts-garland-bulb mmts-garland-bulb--d" cx="160" cy="7" r="1.9" fill="#FFE6A7"/>
    </svg>
  `;
  return tile.repeat(24);
}
class ChristmasWidget {
  constructor() {
    this.polarity = "dark";
    this.effectiveMotion = MOTION_MODES.FULL;
    this.prefs = loadXmasPrefs();
    this.isOpen = false;
    this.flurryUntilMs = 0;

    this.garlandEl = null;
    this.canvasEl = null;
    this.ctx = null;
    this.dockEl = null;
    this.dockBtn = null;
    this.pauseBtn = null;
    this.drawerEl = null;

    this.flakes = [];
    this.rafId = null;
    this.lastFrameMs = 0;
    this.countdownTimer = null;

    this.onResizeBound = () => this.resizeCanvas();
    this.onVisibilityBound = () => this.syncAnimationLoop();
    this.onKeyDownBound = (e) => this.handleKeyDown(e);
  }

  mount(polarity, effectiveMotion) {
    this.polarity = polarity || "dark";
    this.effectiveMotion = effectiveMotion || MOTION_MODES.FULL;

    if (!this.garlandEl) {
      this.garlandEl = document.createElement("div");
      this.garlandEl.id = "mmts-xmas-garland";
      this.garlandEl.setAttribute("aria-hidden", "true");
      this.garlandEl.innerHTML = buildGarlandMarkup();
      document.body.appendChild(this.garlandEl);
    }

    if (!this.canvasEl) {
      this.canvasEl = document.createElement("canvas");
      this.canvasEl.id = "mmts-xmas-snow";
      this.canvasEl.setAttribute("aria-hidden", "true");
      this.ctx = this.canvasEl.getContext ? this.canvasEl.getContext("2d") : null;
      document.body.appendChild(this.canvasEl);
      this.resizeCanvas();
    }

    if (!this.dockEl) {
      this.dockEl = document.createElement("div");
      this.dockEl.id = "mmts-xmas-dock";
      this.dockEl.className = "mmts-dock mmts-dock--xmas";
      this.dockEl.innerHTML = `
        <button type="button" class="mmts-dock-btn mmts-dock-btn--xmas" id="mmts-xmas-open" aria-expanded="false" aria-controls="mmts-xmas-drawer" aria-label="Open Winter Studio">
          <span class="mmts-dock-icon">${snowflakeGlyphSvg(16)}</span>
          <span class="mmts-dock-label" id="mmts-xmas-dock-label"></span>
        </button>
        <button type="button" class="mmts-dock-pause" id="mmts-xmas-pause" aria-label="Pause snowfall" aria-pressed="false" title="Pause or resume snowfall">
          ${pauseGlyphSvg()}
        </button>
      `;
      this.dockBtn = this.dockEl.querySelector("#mmts-xmas-open");
      this.pauseBtn = this.dockEl.querySelector("#mmts-xmas-pause");
      this.dockBtn.addEventListener("click", () => this.toggleDrawer());
      this.pauseBtn.addEventListener("click", () => this.toggleSnowPause());
      document.body.appendChild(this.dockEl);
    }

    if (!this.drawerEl) {
      this.drawerEl = document.createElement("div");
      this.drawerEl.id = "mmts-xmas-drawer";
      this.drawerEl.className = "mmts-drawer mmts-drawer--xmas";
      this.drawerEl.setAttribute("role", "dialog");
      this.drawerEl.setAttribute("aria-label", "Winter Hearth and Snow Studio");
      this.drawerEl.hidden = true;
      document.body.appendChild(this.drawerEl);
    }

    window.addEventListener("resize", this.onResizeBound);
    document.addEventListener("visibilitychange", this.onVisibilityBound);
    document.addEventListener("keydown", this.onKeyDownBound);

    this.applyDomAttrs();
    this.syncCountdown();
    this.seedFlakes();
    this.syncAnimationLoop();

    if (this.countdownTimer === null) {
      this.countdownTimer = window.setInterval(() => {
        this.syncCountdown();
        if (this.isOpen) this.renderDrawer();
      }, 60_000);
    }
  }

  updateTheme(polarity, effectiveMotion) {
    this.polarity = polarity || "dark";
    this.effectiveMotion = effectiveMotion || MOTION_MODES.FULL;
    this.applyDomAttrs();
    this.seedFlakes();
    this.syncAnimationLoop();
    if (this.isOpen) {
      this.renderDrawer();
    }
  }

  applyDomAttrs() {
    if (this.prefs.hearthOn) {
      document.documentElement.setAttribute("data-mm-theme-hearth", "on");
    } else {
      document.documentElement.removeAttribute("data-mm-theme-hearth");
    }

    if (this.prefs.snowCapsOn) {
      document.documentElement.setAttribute("data-mm-theme-snowcaps", "on");
    } else {
      document.documentElement.removeAttribute("data-mm-theme-snowcaps");
    }

    if (this.garlandEl) {
      const effectiveGarland =
        this.prefs.garlandMode === "off"
          ? "off"
          : this.effectiveMotion === MOTION_MODES.STATIC
            ? "steady"
            : this.prefs.garlandMode;
      this.garlandEl.setAttribute("data-garland-mode", effectiveGarland);
      this.garlandEl.hidden = effectiveGarland === "off";
    }

    if (this.pauseBtn) {
      const canAnimate = this.effectiveMotion === MOTION_MODES.FULL;
      this.pauseBtn.hidden = !canAnimate;
      const isPaused = this.prefs.snowMode === "paused";
      this.pauseBtn.setAttribute("aria-pressed", isPaused ? "true" : "false");
      this.pauseBtn.setAttribute("aria-label", "Pause snowfall");
      this.pauseBtn.setAttribute("title", isPaused ? "Resume snowfall" : "Pause snowfall");
      this.pauseBtn.innerHTML = isPaused ? playGlyphSvg() : pauseGlyphSvg();
    }
  }

  syncCountdown() {
    const label = this.dockEl?.querySelector("#mmts-xmas-dock-label");
    if (!label) return;
    const info = computeHolidayCountdown(new Date());
    label.textContent = info.dockLabel;
  }

  toggleSnowPause() {
    this.prefs.snowMode = this.prefs.snowMode === "paused" ? "gentle" : "paused";
    saveXmasPrefs(this.prefs);
    this.applyDomAttrs();
    this.seedFlakes();
    this.syncAnimationLoop();
    if (this.isOpen) this.renderDrawer();
  }

  triggerFlurry() {
    if (this.effectiveMotion !== MOTION_MODES.FULL) return;
    if (this.prefs.snowMode === "paused") {
      this.prefs.snowMode = "gentle";
      saveXmasPrefs(this.prefs);
      this.applyDomAttrs();
    }
    this.flurryUntilMs = Date.now() + 3000;
    this.seedFlakes(true);
    this.syncAnimationLoop();
    if (this.isOpen) this.renderDrawer();
  }

  shouldAnimateSnow() {
    return (
      Boolean(this.ctx) &&
      this.effectiveMotion === MOTION_MODES.FULL &&
      this.prefs.snowMode !== "paused" &&
      !document.hidden
    );
  }

  resizeCanvas() {
    if (!this.canvasEl) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth || 1280;
    const h = window.innerHeight || 720;
    this.canvasEl.width = Math.floor(w * dpr);
    this.canvasEl.height = Math.floor(h * dpr);
    this.canvasEl.style.width = `${w}px`;
    this.canvasEl.style.height = `${h}px`;
    if (this.ctx && typeof this.ctx.setTransform === "function") {
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  seedFlakes(boost = false) {
    if (!this.canvasEl) return;
    const w = window.innerWidth || 1280;
    const h = window.innerHeight || 720;
    const isMobile = w <= 768;
    const baseCount =
      this.prefs.snowMode === "blizzard"
        ? isMobile
          ? 34
          : 76
        : isMobile
          ? 18
          : 38;
    const target = boost ? Math.min(96, baseCount + 26) : baseCount;
    while (this.flakes.length < target) {
      this.flakes.push(this.createFlake(w, h, Math.random() * h));
    }
    if (this.flakes.length > target) {
      this.flakes.length = target;
    }
  }

  createFlake(w, h, yPos = -10) {
    const depth = Math.random();
    return {
      x: Math.random() * w,
      y: yPos,
      r: 1.2 + depth * 3.1,
      speedY: 16 + depth * 34,
      swayAmp: 8 + depth * 18,
      swayFreq: 0.4 + Math.random() * 0.9,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.25 + depth * 0.52,
      crystal: depth > 0.72,
    };
  }

  clearCanvas() {
    if (!this.ctx || !this.canvasEl) return;
    const w = window.innerWidth || 1280;
    const h = window.innerHeight || 720;
    this.ctx.clearRect(0, 0, w, h);
  }

  syncAnimationLoop() {
    if (!this.shouldAnimateSnow()) {
      if (this.rafId !== null) {
        window.cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      this.clearCanvas();
      return;
    }
    if (this.rafId === null) {
      // Paint immediately on mount/resume so flakes show on frame 0 without waiting for next rAF tick.
      this.drawFrame(0.016, performance.now() / 1000);
      this.lastFrameMs = performance.now();
      const step = (now) => {
        if (!this.shouldAnimateSnow()) {
          this.rafId = null;
          this.clearCanvas();
          return;
        }
        const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrameMs) / 1000));
        this.lastFrameMs = now;
        this.drawFrame(dt, now / 1000);
        this.rafId = window.requestAnimationFrame(step);
      };
      this.rafId = window.requestAnimationFrame(step);
    }
  }

  drawFrame(dt, elapsedSec) {
    const ctx = this.ctx;
    if (!ctx) return;
    const w = window.innerWidth || 1280;
    const h = window.innerHeight || 720;
    const inFlurry = Date.now() < this.flurryUntilMs;
    const speedMul = this.prefs.snowMode === "blizzard" ? 1.65 : inFlurry ? 2.1 : 1.0;

    const isMobile = w <= 768;
    const normalCap = this.prefs.snowMode === "blizzard" ? (isMobile ? 34 : 76) : isMobile ? 18 : 38;
    if (!inFlurry && this.flakes.length > normalCap) {
      this.seedFlakes(false);
    }

    ctx.clearRect(0, 0, w, h);
    const isLight = this.polarity === "light";
    const fillRgb = isLight ? "104, 152, 178" : "241, 248, 250";
    const strokeRgb = isLight ? "72, 126, 156" : "255, 255, 255";

    for (let i = 0; i < this.flakes.length; i += 1) {
      const f = this.flakes[i];
      f.y += f.speedY * speedMul * dt;
      f.x += Math.sin(elapsedSec * f.swayFreq + f.phase) * f.swayAmp * dt * (inFlurry ? 1.8 : 1.0);
      if (f.y > h + 10) {
        this.flakes[i] = this.createFlake(w, h, -8);
        continue;
      }
      if (f.x < -12) f.x = w + 10;
      if (f.x > w + 12) f.x = -10;

      const alpha = isLight ? Math.min(0.68, f.alpha * 0.85) : Math.min(0.92, f.alpha * 1.15);
      if (f.crystal) {
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(elapsedSec * 0.25 + f.phase);
        ctx.strokeStyle = `rgba(${strokeRgb}, ${alpha.toFixed(2)})`;
        ctx.lineWidth = 1.25;
        const arm = f.r * 1.85;
        ctx.beginPath();
        for (let a = 0; a < 3; a += 1) {
          const ang = (a * Math.PI) / 3;
          const dx = Math.cos(ang) * arm;
          const dy = Math.sin(ang) * arm;
          ctx.moveTo(-dx, -dy);
          ctx.lineTo(dx, dy);
        }
        ctx.stroke();
        ctx.restore();
      } else {
        ctx.fillStyle = `rgba(${fillRgb}, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  handleKeyDown(event) {
    if (event.key === "Escape" && this.isOpen) {
      event.preventDefault();
      this.closeDrawer(true);
    }
  }

  toggleDrawer() {
    if (this.isOpen) {
      this.closeDrawer(false);
    } else {
      this.openDrawer();
    }
  }

  openDrawer() {
    if (!this.drawerEl || !this.dockBtn) return;
    this.isOpen = true;
    this.drawerEl.hidden = false;
    this.dockBtn.setAttribute("aria-expanded", "true");
    this.renderDrawer();
    const first = this.drawerEl.querySelector("button");
    if (first) first.focus();
  }

  closeDrawer(restoreFocus = true) {
    if (!this.drawerEl || !this.dockBtn) return;
    this.isOpen = false;
    this.drawerEl.hidden = true;
    this.dockBtn.setAttribute("aria-expanded", "false");
    if (restoreFocus) {
      this.dockBtn.focus();
    }
  }

  captureFocusSelector() {
    const el = document.activeElement;
    if (!el || !this.drawerEl || !this.drawerEl.contains(el)) return null;
    if (el.id) return `#${el.id}`;
    const snow = el.getAttribute("data-snow");
    if (snow) return `[data-snow="${snow}"]`;
    const garland = el.getAttribute("data-garland");
    if (garland) return `[data-garland="${garland}"]`;
    return null;
  }

  restoreFocusSelector(selector) {
    if (!selector || !this.drawerEl || !this.isOpen) return;
    const target = this.drawerEl.querySelector(selector);
    if (target && !target.disabled && typeof target.focus === "function") {
      target.focus();
    }
  }

  renderDrawer() {
    if (!this.drawerEl) return;
    const prevFocus = this.captureFocusSelector();
    const info = computeHolidayCountdown(new Date());
    const staticLocked = this.effectiveMotion === MOTION_MODES.STATIC;

    const snowOptions = [
      { id: "gentle", label: "Gentle" },
      { id: "blizzard", label: "Blizzard" },
      { id: "paused", label: "Paused" },
    ]
      .map((opt) => {
        const active = (staticLocked ? "paused" : this.prefs.snowMode) === opt.id;
        return `<button type="button" class="mmts-seg-btn${active ? " is-active" : ""}" data-snow="${opt.id}" aria-pressed="${active ? "true" : "false"}"${staticLocked && opt.id !== "paused" ? " disabled" : ""}>${opt.label}</button>`;
      })
      .join("");

    const garlandOptions = [
      { id: "twinkle", label: "Twinkle" },
      { id: "steady", label: "Steady" },
      { id: "off", label: "Off" },
    ]
      .map((opt) => {
        const effectiveGarland = staticLocked && this.prefs.garlandMode === "twinkle" ? "steady" : this.prefs.garlandMode;
        const active = effectiveGarland === opt.id;
        return `<button type="button" class="mmts-seg-btn${active ? " is-active" : ""}" data-garland="${opt.id}" aria-pressed="${active ? "true" : "false"}"${staticLocked && opt.id === "twinkle" ? " disabled" : ""}>${opt.label}</button>`;
      })
      .join("");

    this.drawerEl.innerHTML = `
      <div class="mmts-drawer__header">
        <div class="mmts-drawer__title">
          <span class="mmts-drawer__glyph">${snowflakeGlyphSvg(16)}</span>
          <span>Winter Hearth Studio</span>
        </div>
        <button type="button" class="mmts-icon-btn" id="mmts-xmas-close" aria-label="Close Winter Studio">
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg>
        </button>
      </div>
      <div class="mmts-drawer__body">
        <div class="mmts-countdown-grid">
          <div class="mmts-countdown-card">
            <span class="mmts-countdown-label">Christmas</span>
            <strong class="mmts-countdown-val">${info.isChristmasDay ? "Today" : `${info.xmasDays}d ${info.xmasHours}h`}</strong>
          </div>
          <div class="mmts-countdown-card">
            <span class="mmts-countdown-label">New Year</span>
            <strong class="mmts-countdown-val">${info.isNewYearsDay ? "Today" : `${info.nyDays}d ${info.nyHours}h`}</strong>
          </div>
        </div>

        <div class="mmts-field">
          <div class="mmts-field-label">Snowfall</div>
          <div class="mmts-seg-row" role="group" aria-label="Snowfall intensity">
            ${snowOptions}
          </div>
          ${staticLocked ? '<div class="mmts-field-note">Motion is set to Static in Settings or by reduced-motion preference.</div>' : ""}
        </div>

        <div class="mmts-field">
          <div class="mmts-field-label">Header Garland</div>
          <div class="mmts-seg-row" role="group" aria-label="Header pine garland mode">
            ${garlandOptions}
          </div>
        </div>

        <div class="mmts-switch-row">
          <span class="mmts-field-label" id="mmts-snowcaps-lbl">Message Snow Frost</span>
          <button type="button" role="switch" id="mmts-snowcaps-toggle" class="mmts-switch${this.prefs.snowCapsOn ? " is-on" : ""}" aria-labelledby="mmts-snowcaps-lbl" aria-checked="${this.prefs.snowCapsOn ? "true" : "false"}">
            <span class="mmts-switch-knob"></span>
          </button>
        </div>

        <div class="mmts-switch-row">
          <span class="mmts-field-label" id="mmts-hearth-lbl">Hearth Composer Rim</span>
          <button type="button" role="switch" id="mmts-hearth-toggle" class="mmts-switch${this.prefs.hearthOn ? " is-on" : ""}" aria-labelledby="mmts-hearth-lbl" aria-checked="${this.prefs.hearthOn ? "true" : "false"}">
            <span class="mmts-switch-knob"></span>
          </button>
        </div>

        <div class="mmts-btn-row">
          <button type="button" class="mmts-btn mmts-btn--primary" id="mmts-xmas-flurry"${staticLocked ? " disabled" : ""}>Trigger Snow Flurry</button>
        </div>
      </div>
    `;

    this.drawerEl.querySelector("#mmts-xmas-close")?.addEventListener("click", () => this.closeDrawer(true));
    this.drawerEl.querySelectorAll("[data-snow]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-snow");
        if (!mode || staticLocked) return;
        this.prefs.snowMode = mode;
        saveXmasPrefs(this.prefs);
        this.applyDomAttrs();
        this.seedFlakes();
        this.syncAnimationLoop();
        this.renderDrawer();
      });
    });
    this.drawerEl.querySelectorAll("[data-garland]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-garland");
        if (!mode) return;
        this.prefs.garlandMode = mode;
        saveXmasPrefs(this.prefs);
        this.applyDomAttrs();
        this.renderDrawer();
      });
    });
    this.drawerEl.querySelector("#mmts-snowcaps-toggle")?.addEventListener("click", () => {
      this.prefs.snowCapsOn = !this.prefs.snowCapsOn;
      saveXmasPrefs(this.prefs);
      this.applyDomAttrs();
      this.renderDrawer();
    });
    this.drawerEl.querySelector("#mmts-hearth-toggle")?.addEventListener("click", () => {
      this.prefs.hearthOn = !this.prefs.hearthOn;
      saveXmasPrefs(this.prefs);
      this.applyDomAttrs();
      this.renderDrawer();
    });
    this.drawerEl.querySelector("#mmts-xmas-flurry")?.addEventListener("click", () => this.triggerFlurry());
    this.restoreFocusSelector(prevFocus);
  }

  destroy() {
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.countdownTimer !== null) {
      window.clearInterval(this.countdownTimer);
      this.countdownTimer = null;
    }
    window.removeEventListener("resize", this.onResizeBound);
    document.removeEventListener("visibilitychange", this.onVisibilityBound);
    document.removeEventListener("keydown", this.onKeyDownBound);
    document.documentElement.removeAttribute("data-mm-theme-hearth");
    document.documentElement.removeAttribute("data-mm-theme-snowcaps");

    this.garlandEl?.remove();
    this.canvasEl?.remove();
    this.dockEl?.remove();
    this.drawerEl?.remove();

    this.garlandEl = null;
    this.canvasEl = null;
    this.ctx = null;
    this.dockEl = null;
    this.dockBtn = null;
    this.pauseBtn = null;
    this.drawerEl = null;
    this.flakes = [];
    this.isOpen = false;
  }
}


// --- theme-engine.js ---



const THEME_ATTRS = [
  "data-mm-theme",
  "data-mm-theme-family",
  "data-mm-theme-polarity",
  "data-mm-theme-motion",
  "data-mm-theme-hearth",
  "data-mm-theme-snowcaps",
];
class ThemeEngine {
  constructor(cssText = "") {
    this.cssText = cssText;
    this.activePreset = THEME_PRESETS.DEFAULT;
    this.activeFamily = null;
    this.activePolarity = null;
    this.activeMotion = null;
    this.activeWidget = null;
  }

  mountStyles() {
    let styleEl = document.getElementById(STYLE_ELEMENT_ID);
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = STYLE_ELEMENT_ID;
      styleEl.textContent = this.cssText;
      const head = document.head || document.documentElement;
      head.appendChild(styleEl);
    }
    return styleEl;
  }

  unmountStyles() {
    const styleEl = document.getElementById(STYLE_ELEMENT_ID);
    if (styleEl && typeof styleEl.remove === "function") {
      styleEl.remove();
    }
  }

  clearHtmlAttrs() {
    const root = document.documentElement;
    if (!root) return;
    for (const attr of THEME_ATTRS) {
      if (root.hasAttribute(attr)) {
        root.removeAttribute(attr);
      }
    }
  }

  destroyWidget() {
    if (this.activeWidget) {
      this.activeWidget.destroy();
      this.activeWidget = null;
      this.activeFamily = null;
    }
  }

  apply(config) {
    if (!config || config.preset === THEME_PRESETS.DEFAULT || !config.entry) {
      this.teardown();
      return;
    }

    const { preset, effectiveMotion, entry } = config;
    const sameState =
      this.activePreset === preset &&
      this.activePolarity === entry.polarity &&
      this.activeMotion === effectiveMotion &&
      this.activeFamily === entry.family &&
      Boolean(document.getElementById(STYLE_ELEMENT_ID));
    if (sameState) {
      return;
    }

    this.mountStyles();

    const root = document.documentElement;
    root.setAttribute("data-mm-theme", preset);
    root.setAttribute("data-mm-theme-family", entry.family);
    root.setAttribute("data-mm-theme-polarity", entry.polarity);
    root.setAttribute("data-mm-theme-motion", effectiveMotion);

    if (this.activeFamily !== entry.family) {
      this.destroyWidget();
      if (entry.family === "chess") {
        this.activeWidget = new ChessWidget();
        this.activeWidget.mount();
      } else if (entry.family === "christmas") {
        this.activeWidget = new ChristmasWidget();
        this.activeWidget.mount(entry.polarity, effectiveMotion);
      }
      this.activeFamily = entry.family;
    } else if (this.activeWidget && typeof this.activeWidget.updateTheme === "function") {
      this.activeWidget.updateTheme(entry.polarity, effectiveMotion);
    }

    this.activePreset = preset;
    this.activePolarity = entry.polarity;
    this.activeMotion = effectiveMotion;
  }

  teardown() {
    this.destroyWidget();
    this.unmountStyles();
    this.clearHtmlAttrs();
    this.activePreset = THEME_PRESETS.DEFAULT;
    this.activeFamily = null;
    this.activePolarity = null;
    this.activeMotion = null;
  }
}


// --- index.js ---



function readPrefersReducedMotion() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches === true;
  } catch {
    return false;
  }
}

class ThemeStudioPlugin {
  constructor() {
    this.store = null;
    this.unsubscribe = null;
    this.mediaQuery = null;
    this.onMediaChangeBound = () => this.sync(true);
    this.engine = null;
    this.lastSignature = null;
    this.overridePreset = null;
    this.overrideMotion = null;
  }

  initialize(registry, store) {
    this.store = store || null;
    this.engine = new ThemeEngine(__MMTS_THEME_CSS__);

    if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
      try {
        this.mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
        if (typeof this.mediaQuery.addEventListener === "function") {
          this.mediaQuery.addEventListener("change", this.onMediaChangeBound);
        }
      } catch {
        this.mediaQuery = null;
      }
    }

    if (this.store && typeof this.store.subscribe === "function") {
      this.unsubscribe = this.store.subscribe(() => this.sync(false));
    }

    if (typeof registry?.registerUserSettings === "function") {
      registry.registerUserSettings({
        id: PLUGIN_ID,
        uiName: "Custom Themes",
        sections: [
          {
            title: "Workspace Theme",
            onSubmit: () => this.sync(true),
            settings: [
              {
                name: THEME_PREF_NAME,
                title: "Full Mattermost Theme Preset",
                type: "radio",
                default: THEME_PRESETS.DEFAULT,
                helpText:
                  "Choose a personal full-app theme. Default leaves Mattermost 100% unchanged for you and everyone else. Syncs across your devices.",
                options: [
                  {
                    value: THEME_PRESETS.DEFAULT,
                    text: "Default (Standard Mattermost)",
                    helpText: "Zero custom CSS, zero overlays, zero extra scripts running.",
                  },
                  {
                    value: THEME_PRESETS.CHESS_DARK,
                    text: THEME_REGISTRY[THEME_PRESETS.CHESS_DARK].label,
                    helpText: THEME_REGISTRY[THEME_PRESETS.CHESS_DARK].description,
                  },
                  {
                    value: THEME_PRESETS.CHESS_LIGHT,
                    text: THEME_REGISTRY[THEME_PRESETS.CHESS_LIGHT].label,
                    helpText: THEME_REGISTRY[THEME_PRESETS.CHESS_LIGHT].description,
                  },
                  {
                    value: THEME_PRESETS.CHRISTMAS_DARK,
                    text: THEME_REGISTRY[THEME_PRESETS.CHRISTMAS_DARK].label,
                    helpText: THEME_REGISTRY[THEME_PRESETS.CHRISTMAS_DARK].description,
                  },
                  {
                    value: THEME_PRESETS.CHRISTMAS_LIGHT,
                    text: THEME_REGISTRY[THEME_PRESETS.CHRISTMAS_LIGHT].label,
                    helpText: THEME_REGISTRY[THEME_PRESETS.CHRISTMAS_LIGHT].description,
                  },
                ],
              },
            ],
          },
          {
            title: "Ambient Effects & Motion",
            onSubmit: () => this.sync(true),
            settings: [
              {
                name: MOTION_PREF_NAME,
                title: "Snowfall, Garland Twinkle, and Subtle Shimmer",
                type: "radio",
                default: MOTION_MODES.FULL,
                helpText:
                  "Only applies when Chess or Christmas is selected. Automatically switches to Static if your OS has reduced motion enabled.",
                options: [
                  {
                    value: MOTION_MODES.FULL,
                    text: "Full craft and ambient effects (Default)",
                    helpText:
                      "Gentle snowfall, twinkling fairy lights, and subtle header sheen with a 1-click pause button.",
                  },
                  {
                    value: MOTION_MODES.STATIC,
                    text: "Calm / Static (No motion)",
                    helpText:
                      "Keep the full color palette, SVG pine garland, and interactive drawers with all animations paused.",
                  },
                ],
              },
            ],
          },
        ],
      });
    }

    if (typeof window !== "undefined") {
      window.__mmThemeStudioPreview = (preset = null, motion = null) => {
        this.overridePreset = preset === null ? null : String(preset);
        this.overrideMotion = motion === null ? null : String(motion);
        return this.sync(true);
      };
    }

    this.sync(true);
  }

  sync(force = false) {
    const state =
      this.store && typeof this.store.getState === "function" ? this.store.getState() : null;
    const rawPreset = this.overridePreset ?? readPrefValue(state, THEME_PREF_NAME) ?? "";
    const rawMotion = this.overrideMotion ?? readPrefValue(state, MOTION_PREF_NAME) ?? "";
    const reduced = readPrefersReducedMotion();
    const signature = `${rawPreset}|${rawMotion}|${reduced ? "1" : "0"}`;

    if (!force && signature === this.lastSignature) {
      return null;
    }
    this.lastSignature = signature;

    const config = resolveThemeConfig(state, {
      overridePreset: this.overridePreset,
      overrideMotion: this.overrideMotion,
      prefersReducedMotion: reduced,
    });
    this.engine?.apply(config);
    return {
      preset: config.preset,
      motion: config.motion,
      effectiveMotion: config.effectiveMotion,
      family: config.entry?.family || null,
      polarity: config.entry?.polarity || null,
    };
  }

  uninitialize() {
    if (this.unsubscribe) {
      this.unsubscribe();
      this.unsubscribe = null;
    }
    if (this.mediaQuery && typeof this.mediaQuery.removeEventListener === "function") {
      this.mediaQuery.removeEventListener("change", this.onMediaChangeBound);
    }
    this.mediaQuery = null;
    this.engine?.teardown();
    this.engine = null;
    this.lastSignature = null;
    this.overridePreset = null;
    this.overrideMotion = null;
    if (typeof window !== "undefined") {
      delete window.__mmThemeStudioPreview;
    }
    this.store = null;
  }
}

if (typeof window !== "undefined" && typeof window.registerPlugin === "function") {
  window.registerPlugin(PLUGIN_ID, new ThemeStudioPlugin());
}

})();
