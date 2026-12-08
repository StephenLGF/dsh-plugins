# DSH 项目地图

在 DeepSeek Harness 对话区的「轨迹」旁增加「项目地图」标签。每个 Git 项目保存一份地图，同一项目的不同对话读取同一份结果。

## 安装

当前为本地首版 `0.1.0`，尚未发布到 npm。Harness Desktop 用户在「设置 → 打开 DSH 终端」中执行：

```bash
dsh plugin add /absolute/path/to/dsh-plugins/plugins/project-map
```

使用 Desktop 自带的 DSH 终端及包管理器；普通 CLI 可能拒绝管理 `desktop` profile。安装后重启 Desktop。Web 用户在本仓库执行 `npx @deepseek-ai/dsh plugin --profile web add ./plugins/project-map`。

地图区域只保留画布，搜索、更新和缩放以画布内浮动控件提供，节点详情默认隐藏。点击节点不会自动平移画布；搜索和引用跳转会展开目标路径并定位目标。手动展开/收起优先于自适应规则，画布内「自动折叠」按钮可恢复自动状态。

需要支持 `conversation.view`、会话标准 hooks 和 locale 插件的 Harness。纯空白会话的标签显示由 Harness 对话页决定；进入已有对话后可使用地图。

## 使用

1. 打开关联了 Git 仓库根目录的项目对话，切换到「项目地图」。
2. 先在 Harness 设置中配置默认模型，再点击「AI 分析」。插件扫描当前工作区，包括未提交修改及未被 Git 忽略的新文件。
3. 树在同一画布平铺展示，按画布宽高及节点密度自动折叠深层分支。点击节点左侧箭头或双击节点展开/收起，保留父节点及兄弟分支；单击节点打开浮动详情，点击空白关闭。图形由 AntV X6 渲染、AntV Hierarchy compactBox 紧凑树布局，可平移、缩放和适应画布。同级目录优先、名称自然排序，节点用 VS Code 图标区分类型。
4. 搜索文件或符号，点击结果定位；浮动详情中的引用、引用目标和包含节点均可继续跳转，支持返回上个节点。
5. 下次打开直接加载已保存地图。「刷新」检测源码变化，「AI 更新」生成新的地图。「业务模块」打开画布内的浮动面板，可跳转到对应节点。

文件保存于被分析项目的 `.project-map/map.json`。可以将该目录提交到 Git，其他开发者 clone 后直接加载。地图包含相对路径、符号、注释说明、引用位置、源码片段和文件指纹；不包含本机项目绝对路径。插件不会自动提交或推送。

## 分析范围

- 所有纳入扫描的文件建立目录/文件节点。
- TypeScript、JavaScript、TSX、JSX、MTS、CTS、MJS、CJS 提取具名函数、箭头函数、类和方法。
- TSX/JSX 中首字母大写的具名函数先按组件展示。这是首版识别规则。
- TypeScript 检查器解析符号引用、导入与再导出，读取根目录 tsconfig/jsconfig 的路径别名。
- 静态解析提供结构、引用和源码快照；AI 分批生成目录、文件、函数、组件及类的说明，再整理项目概览与业务模块。AI 不改写静态引用关系。
- 更新时按文件内容指纹统计新增、修改、删除，复用未受源码或直接引用变化影响的 AI 说明，同步刷新目录及业务模块；代码结构与引用仍重新索引。分支名和 commit 用于展示，源码内容用于判断过期。
- 更新成功后原子替换地图文件。分析期间源码发生变化时拒绝保存，并提示重试。

默认排除 `.git`、`.project-map`、`node_modules`、`dist`、`build`、`coverage`、`lib`、`vendor`、`.next`、`.env*` 和证书/私钥文件。尊重 Git 对未跟踪文件的忽略规则，已跟踪文件仍按显式排除规则过滤。二进制及超过 512 KB 的文件只展示结构；符号链接不读取。

## 配置

```yaml
- insert:
    - id: project-map
      name: '@stephen1620/dsh-project-map'
      config:
        allowedRoots:
          - /absolute/path/to/projects
```

`allowedRoots` 可限制服务端能够访问的项目目录。仅接受 Git 仓库根目录；地图目录不能为符号链接。接口拒绝跨站请求。

## 开发与验证

和仓库其他插件一样，需要在 Harness monorepo 的 `packages/client/project-map/` 下构建，不使用目录软链作为插件包。

```bash
rsync -a --exclude node_modules --exclude lib \
  /absolute/path/to/dsh-plugins/plugins/project-map/ \
  /absolute/path/to/deepseek-harness/packages/client/project-map/
cd /absolute/path/to/deepseek-harness
pnpm install
pnpm exec tsc -p packages/client/project-map/tsconfig.json
pnpm --dir packages/client/project-map bundle
```

将 `lib/` 同步回本仓库后，在本仓库执行 `npm test` 和 `node scripts/verify-package.mjs plugins/project-map`。运行分析测试需要可解析 `typescript` 生产依赖。发布包包含已构建的客户端和服务端产物，使用方无需源码构建环境。

## Model Experience

点击分析会通过 Harness 的 `llm` 服务调用默认模型，复用已配置的适配器与凭据，不创建额外对话。源码片段、节点摘要及引用名称会发送到该模型，产生正常模型用量。可在插件配置中同时指定 `provider` 和 `model` 覆盖默认模型。

每批最多 8 个节点，每个节点最多提供 2000 字符源码片段；单次模型调用最多 6000 输出 token、120 秒，整次分析最多 30 分钟。AI 说明标记来源，业务模块基于代码摘要推断。业务概览输入最多约 80 KB，大项目可能只覆盖部分目录和文件。模型失败、返回格式错误或分析期间源码变化时保留旧地图，成功后原子保存结果。

已有静态地图可以直接查看，点击「AI 更新」补充 AI 分析。同模型且源码未变化时复用已有 AI 结果；换模型后重新分析。服务端静态接口仍可使用 `POST /api/project-map/analyze?path=...`，加入 `ai=1` 启用 AI。

## Known Limitations and Deferred Work

- 首版支持最多 5000 个文件、24 MB 扫描内容，单份地图上限 48 MB；图形按自适应折叠及手动展开状态展示，采用 X6 可视区域渲染；搜索覆盖全部节点并展开目标路径。
- 扫描大项目时 TypeScript 分析仍在服务端进程内完成；任务后台化、取消、断点恢复留待后续。
- 未支持多 tsconfig 的完整 monorepo 语义隔离、其他语言语义分析、匿名回调独立节点、memo/forwardRef 包装组件识别、动态调用和反射。
- 引用属于静态符号引用，不等同于运行时调用；节点跳转展示保存时的源码片段，过期结果有明确提示。
- 地图按项目保存，更新会替换该项目的上一次快照；暂不保存多个分支的历史地图。
- 手工编辑说明、完整源码编辑器跳转、更细粒度增量语义索引及模型分析实时进度留待后续。
- 首版采用单个 JSON 产物，后续可按源文件分片以降低大型仓库的合并冲突。
