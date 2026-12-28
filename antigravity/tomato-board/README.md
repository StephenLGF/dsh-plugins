# Tomato Studio（Antigravity 插件）

为 **Antigravity（反重力）** 提供与 DeepSeek Harness 同源的 Apple HIG / macOS Sequoia 风格 Gitee Team（番茄）可视化工作台（MCP App UI 插件）。

## 功能特性

- **双入口打开**：通过左侧栏（`global`）或副屏 `+` 菜单（`aux_pane`，隐藏浮动输入框）打开「番茄工作台」，也可让 AI 调用 `open_tomato_board` 工具并直接定位到指定页签、负责人或搜索词。
- **完整复用 4 大页签**：事项看板（含 Spotlight `⌘K` 搜索、筛选胶囊栏与泳道状态点）、任务日历与每周一键报工、PR 助手、团队管理。
- **自适应 Apple 原生外壳**：宽屏使用 214px 毛玻璃左侧栏 + 56px 顶栏（对齐 AMem Studio），窄副屏（`≤720px`）自动切换为顶部胶囊导航；亮/暗色跟随宿主主题自动切换。
- **Antigravity 对话联动**：
  - 点击看板/团队事项卡片可查看详情、执行实时状态流转、复制上下文、在番茄外链打开。
  - 在支持会话能力的视图中，可将事项或 PR 任务（AI 评审、升级文档生成、合并冲突处理）直接「附加到下条消息」「发送到当前对话」或「新建后台对话处理」。
- **本地 Git 仓库管理**：PR 助手内置「管理仓库」弹窗，支持手动添加仓库路径、移除或一键扫描主目录下的 Git 仓库。
- **数据互通**：默认共享 Harness 版本的本地排期文件 `~/.dsh/tomato-worktime/<scope>.json`。

## 必备环境

- Node.js `>=22`（启动脚本会自动查找 `PATH`、`~/.nvm/versions/node/`、`/opt/homebrew/bin`、`/usr/local/bin`）。
- 已安装并登录可访问番茄的 Gitee Team CLI（默认使用 `osc` profile）。

## 快速安装

### 方式一：本仓库一键构建并同步（推荐）

在仓库根目录执行：

```bash
cd antigravity/tomato-board && npm install && cd ../..
npm run build:antigravity-tomato-board
```

脚本会：
1. 复用 `plugins/tomato-board/lib/index.js` 作为 `server/tomato-backend.mjs`；
2. 通过 `esbuild` + `lightningcss` 打包生成单文件 `dist/app.html`；
3. 自动同步运行时文件（`plugin.json`、`mcp_config.json`、`assets/`、`bin/`、`server/`、`dist/`、`skills/`）到 `~/.gemini/config/plugins/tomato-board/`。

### 方式二：使用预构建产物直接安装

仓库已提交构建好的 `dist/app.html` 与 `server/tomato-backend.mjs`，可直接复制到 Antigravity 插件目录：

```bash
mkdir -p ~/.gemini/config/plugins/tomato-board
cp -R antigravity/tomato-board/{plugin.json,mcp_config.json,assets,bin,server,dist,skills} ~/.gemini/config/plugins/tomato-board/
chmod +x ~/.gemini/config/plugins/tomato-board/bin/tomato-board-server
```

安装完成后，在 Antigravity 插件管理页面启用 **Tomato Studio**（如侧栏暂未显示入口，刷新 UI 或重启桌面端即可）。

## 环境变量与本地数据

MCP 服务启动时读取以下可选环境变量：

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `TOMATO_CLI_EXECUTABLE` | `gitee` | Gitee CLI 可执行文件名或绝对路径 |
| `TOMATO_PROFILE` | `osc` | Gitee CLI profile |
| `TOMATO_ORIGIN` | `https://osc.gitee.work` | 番茄站点地址 |
| `TOMATO_TENANT` | `xly-poc` | 番茄租户 |
| `TOMATO_IQL` | 空 | 看板附加查询条件 |
| `TOMATO_WORKTIME_DATA_FILE` | 与 DSH 共享 `~/.dsh/tomato-worktime/<scope>.json` | 自定义本地排期文件路径 |
| `TOMATO_BOARD_APP_HTML` | `${PLUGIN_ROOT}/dist/app.html` | 调试时指定本地 HTML 路径 |

插件自身的界面偏好（筛选、泳道顺序、团队配置）与 PR 仓库列表保存在 Antigravity 传入的 `${PLUGIN_DATA}` 目录（`prefs.json`、`workspaces.json`）。

## License

MIT
