# dsh-clear-chat

DeepSeek Harness（DSH）Web 界面插件：给聊天加一个 **清除聊天内容** 命令。

## 做什么

- `/` 菜单「命令」区新增 **清除聊天内容**（输入 `/clear` 回车也可触发）
- 默认快捷键 `⌘/Ctrl + Alt + C`

触发后：当前会话移入**归档**（可随时恢复），同时打开同一工作区的**空白新会话**——相当于清空聊天记录重新开始。正在运行的会话会被拒绝归档，保持原样不受影响。

纯客户端实现：不改宿主、不删任何日志，归档的会话随时可还原。

## 安装

DSH Web 界面 → **插件** → **添加插件** → 选择本目录；或命令行：

```sh
dsh plugin --profile web add link:/path/to/clear-chat
```

装完刷新页面即可。要求 DSH ≥ 0.2.2（需要 `commandUi` / `shortcuts` / `uiWorkspace` 客户端服务）。

## 文件

| 文件 | 作用 |
|---|---|
| `client.js` | 浏览器端：注册 `/clear` 命令贡献、`session.clear` 快捷键、中英文文案 |
| `index.js` | 宿主端空实现（本插件无宿主逻辑） |
| `cordis.patch.yml` | 把插件行插入 profile 组成 |
| `locale/` | 插件详情页的标题与描述（zh / en） |
| `icon.svg` | 插件图标 |

## License

MIT
