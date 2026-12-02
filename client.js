/**
 * Browser half of @local/dsh-clear-chat.
 *
 * Adds a "clear chat" (清除聊天内容) capability with two entry points:
 *
 *  - the `/clear` composer command (client command contribution), and
 *  - the `session.clear` shortcut command (Commands page + default
 *    Cmd/Ctrl+Alt+C), listed beside the built-in session commands.
 *
 * DSH Session logs are append-only, so the current conversation cannot be
 * wiped in place. The action therefore performs the supported equivalent:
 *
 *   1. archive the session currently displayed in the main view — it leaves
 *      the list and can be restored with the built-in unarchive action; if
 *      archiving is refused (e.g. the session is still running) it simply
 *      stays in the list, and
 *   2. open the Workspace blank through `uiWorkspace.startSession()`, the
 *      same navigation the built-in New Session shortcut performs, so the
 *      conversation view is empty and the Agent starts with a fresh context.
 */
window.__ModuleLoader__.load({
  id: '@local/dsh-clear-chat',
  factory(require) {
    const NS = 'clear-chat';

    const zh = {
      label: '清除聊天内容',
      description: '打开新的空白会话；当前会话移入归档，可随时恢复',
    };
    const en = {
      label: 'Clear chat',
      description: 'Open a fresh blank session; the current one is archived and can be restored',
    };

    function apply(ctx) {
      ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'clear-chat: dictionaries');
      const t = ctx.locale.bind(NS);

      /** The session row the main view currently displays, if any. */
      function currentSession() {
        const byId = ctx.get('sessions')?.list?.getSnapshot()?.byId;
        if (byId === undefined) return undefined;
        return Object.values(byId).find((row) => (row.retainedBy.mainView ?? 0) > 0);
      }

      /** Archive the current nonblank session (best effort), then open a fresh blank session. */
      function clearChat() {
        const uiWorkspace = ctx.get('uiWorkspace');
        if (uiWorkspace === undefined) return;
        const current = currentSession();
        if (current !== undefined && !current.blank) {
          uiWorkspace.archiveSession(current.id).catch((reason) => {
            console.warn('clear-chat: archiving the current session was refused; it stays in the list', reason);
          });
        }
        uiWorkspace.startSession();
      }

      // 1) /clear — composer slash menu entry.
      ctx.effect(() => ctx.commandUi.register({
        name: 'clear',
        label: () => t('label'),
        description: () => t('description'),
        available: () => true,
        ui: { kind: 'action', run: () => { clearChat(); } },
      }), 'clear-chat: /clear contribution');

      // 2) Commands page row + keyboard shortcut beside the built-in session commands.
      ctx.effect(() => ctx.shortcuts.register({
        id: 'session.clear',
        label: () => t('label'),
        aliases: ['clear chat', 'clear conversation'],
        defaults: {
          'desktop:macos': { code: 'KeyC', modifiers: ['primary', 'alt'] },
          'desktop:windows': { code: 'KeyC', modifiers: ['primary', 'alt'] },
          'desktop:linux': { code: 'KeyC', modifiers: ['primary', 'alt'] },
          'web:macos': { code: 'KeyC', modifiers: ['primary', 'alt'] },
          'web:windows': { code: 'KeyC', modifiers: ['primary', 'alt'] },
        },
        regions: ['page', 'editable'],
        modals: ['sidebar'],
        resolve: () => ({ status: 'handled', run: () => { clearChat(); } }),
      }), 'clear-chat: session.clear shortcut');
    }

    return { inject: ['locale', 'commandUi', 'shortcuts'], apply };
  },
});
