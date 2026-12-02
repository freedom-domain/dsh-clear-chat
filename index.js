/**
 * Host half of the clear-chat bundle.
 *
 * The "clear chat" capability is client-side only: DSH Session logs are
 * append-only, so a conversation cannot be wiped in place. The Client module
 * provides the supported equivalent — archiving the current session and
 * opening the Workspace blank — through the `/clear` command and the
 * `session.clear` shortcut.
 */
export function apply() {}
