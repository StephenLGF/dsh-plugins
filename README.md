# DSH Plugins

面向 DeepSeek Harness 与 Antigravity（反重力）的插件集合。

## 插件

| 插件 | 平台 / 包名 | 说明 |
| --- | --- | --- |
| [番茄工作台](./plugins/tomato-board) | DeepSeek Harness · `@stephen1620/dsh-tomato-board` | Apple HIG 风格事项看板、任务日历、PR 助手、团队管理与原生对话联动（0.4.1） |
| [Tomato Studio](./antigravity/tomato-board) | Antigravity（反重力） · `tomato-board` | 基于 MCP App 的完整可视化番茄工作台（侧栏 + 副屏入口，复用全部 4 个页签与本地排期） |
| [项目地图](./plugins/project-map) | DeepSeek Harness · `@stephen1620/dsh-project-map` | 对话区项目地图、X6 图形树、代码引用与仓库内保存（0.1.0，本地实现） |

Harness 插件在 `plugins/` 下独立维护，拥有自己的 README、版本号、构建产物和 npm 发布配置；Antigravity 插件位于 `antigravity/` 下，复用 `plugins/tomato-board` 的源码与后端产物。

## 最近升级内容

- **0.4.1 · 侧栏入口统一与卡片细节打磨**：
  - Harness 侧栏入口由 `sidebar.footer.action` 统一迁移至 `sidebar.panellist`（`order: 35`，直接 SVG 苹果风格番茄图标 `IconTomatoBadge`，与 `tb` 控制台并排显示），并统一 `TomatoBoardPanel` 的挂载/卸载生命周期。
  - 看板卡片与滚动条视觉精修：修复首卡聚焦框被裁切及鼠标点击残留焦点框、悬停显隐细滚动条、外链按钮改为无边框轻图标、精简创建人名并归位卡片底部、移除冗余左侧色条与悬停跳动。
- **Apple HIG / macOS Sequoia 视觉重构（`tomato-board`）**：
  - 新增 SF-Symbol 风格矢量图标集，统一替换原有 Unicode 符号。
  - Harness 端升级为单行三列统一顶栏 + 居中 Segmented Control；事项看板与团队管理的操作栏下移至页内子工具栏，切换页签零位移。
  - 看板新增 Spotlight `⌘K` / `Ctrl+K` 搜索、可清除筛选胶囊栏、泳道状态色点、卡片类型指示条与优先级语义色。
  - 任务日历升级为分段翻周胶囊 `[ ‹ | 今天 | › ]`、红色今日圆标与蓝色「一键报工」主按钮；消除 PR 助手双层顶栏并完善亮/暗分支与 Diff 配色；团队管理切换为 Apple 分类色板与 148px 环形图。
  - 浮层、下拉菜单、弹窗与卡片统一改为不透明实色背景 + 清晰阴影层级，彻底解决嵌套 `backdrop-filter` 导致的文字透底穿模问题。
- **新增 Antigravity（反重力）插件支持（`Tomato Studio`）**：
  - 以 MCP App UI 插件形式接入 Antigravity，提供左侧栏（`global`）与副屏 `+` 菜单（`aux_pane`）双入口，内置 214px 毛玻璃侧栏并在窄屏自动切换为顶部胶囊导航。
  - 直接复用 `plugins/tomato-board` 的 4 个页签与编译后端，共享 `~/.dsh/tomato-worktime/<scope>.json` 本地排期文件。
  - 支持事项详情与实时状态流转、将事项或 PR 任务（评审 / 升级文档 / 冲突处理）附加或发送至 Antigravity 对话、新建后台对话以及本地 Git 仓库管理。
- **任务日历与工时分配体验升级**：
  - 「工时分配」弹窗打开即交互，不再整窗阻塞等待；后台并发核对已建 Task（每批 6 并发）并对当前用户（60s）、字段定义（5m）和客户端元数据/分类（60s）做缓存与请求去重，同时保护用户输入不被后台回包覆盖。
  - 移除弹窗内冗余的「已创建分配」历史 Task 列表，仅保留简洁汇总（`已分配 X 人天 · 剩余可分配 Y 人天`）。
  - 新增 `0.5` 人天显式步进控件，首次点击 `+` 固定为 `0.5` 人天；需求时间段改期联动同步所含 Task 的计划日期。

## 番茄工作台

四个页签依次为事项看板、任务日历、PR 助手和团队管理。支持 Task 与跟踪任务日历、需求工时分配、继承父需求迭代、关联 Bug 和每周一键报工；需求排期保存在本地，Task 日期、负责人、状态和 Bug 关联以番茄为准。

安装、配置、数据存储与开发方式见 [番茄工作台 README](./plugins/tomato-board/README.md)。仓库包含构建产物，从 GitHub 或本地目录安装后，服务端更新需完全退出并重启 DSH。

## Antigravity 插件（Tomato Studio）

详细安装、环境变量与数据路径见 [Tomato Studio README](./antigravity/tomato-board/README.md)。

在本仓库一键构建并同步到 `~/.gemini/config/plugins/tomato-board/`：

```bash
npm run build:antigravity-tomato-board
```

或直接将仓库预构建的 `antigravity/tomato-board/` 运行时文件复制到 `~/.gemini/config/plugins/tomato-board/` 后在 Antigravity 插件管理中启用。

## 仓库结构

```text
dsh-plugins/
├── plugins/
│   ├── tomato-board/        # DeepSeek Harness 番茄工作台插件（Apple HIG 风格）
│   └── project-map/
├── antigravity/
│   └── tomato-board/        # Antigravity Tomato Studio 插件（MCP App UI）
├── scripts/
│   ├── build-tomato-board.mjs
│   ├── build-antigravity-tomato-board.mjs
│   └── verify-package.mjs
└── tests/
```

具体安装、配置和开发说明请进入对应插件目录查看。

## License

各插件的许可证以其目录中的 `LICENSE` 为准。
