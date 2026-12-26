# UI Components

[![Validate component registry](https://github.com/yangboya123/ui-components/actions/workflows/registry.yml/badge.svg)](https://github.com/yangboya123/ui-components/actions/workflows/registry.yml)

**619 个独立组件系列 · 3,803 款样式**（保留 1,353 条原始模板），并提供 **62 个可安装 React + Tailwind 组件**。在线目录按真实功能和结构归类组件，同一组件的实色、描边、幽灵、尺寸及旧版样式统一在预览面板内切换，不重复计算组件数量。支持按原始名称搜索、调整配色、复制当前样式的准确源码；registry 用于把可维护组件源码装进自己的项目。

### 精选交互与完整应用示例

- [精选进阶组件（Featured）](https://yangboya123.github.io/ui-components/?collection=showcase)：10 个已重制的可直接运行、独立交互设计，涵盖 AI、研发工具、协同与商业场景。
- [React 实战组合示例](examples/README.md)：AI 工作台、运营数据工作台，可直接嵌入项目。
- [生产接入指南](docs/production-integration.md)：组件事件、业务逻辑、错误处理和安全边界。

精选组件的源码已针对独立复制、窄屏、键盘焦点和用户自定义配色加强验收，保留原有功能及样式数量。

### Refined 设计系列

新版优先展示 59 个原创、独立 HTML/CSS/JS 的精修实现，涵盖基础控件、表单、导航、数据和 AI 产品交互。采用真实本地状态、明确回调出口、可访问键盘操作、减少动效支持及可复制样式；不是按配色重复计算组件。通过样式筛选选择 **Refined** 或 **Featured**，或在组件详情切换原有模板。设计参考 [shadcn/ui](https://ui.shadcn.com)、[Radix Primitives](https://www.radix-ui.com/primitives)、[Magic UI](https://magicui.design) 的公开设计与交互模式，新版源码以本仓库独立实现为主。本轮设计规范采用 [Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design)、[UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) 与 [UI Skills](https://github.com/ibelick/skills) 的公开指导，详见 [设计审查规范](DESIGN-QUALITY.md)。全量 Craft 规则现覆盖所有 3,803 套 HTML 样式：按真实组件用途调整信息层级、字号、空间、边界、焦点及动效性能；预览与复制源码一致。62 个 React 源码也纳入检查。历史导入组件与第三方许可见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。


[在线组件目录](https://yangboya123.github.io/ui-components/) · [React 文档](https://yangboya123.github.io/ui-components/library.html) · [GitHub 源码](https://github.com/yangboya123/ui-components) · MIT License

![组件库使用流程：选择组件、调整样式、复制代码](docs/usage-guide.svg)

## 开发者文档

[组件文档](https://yangboya123.github.io/ui-components/library.html) 提供 62 个组件的真实交互预览、手机尺寸切换、完整可复制示例、安装命令、类型声明和源文件。文档数据由 registry 源码生成，持续集成检查同步并编译所有示例。

AI 命令面板、提示词输入和工作流监控支持传入业务数据与回调，不会默认连接任何 AI 后端。

## 新增基础组件

- [下拉菜单 · Dropdown Menu](https://yangboya123.github.io/ui-components/library.html?component=dropdown-menu)
- [弹出浮层 · Popover](https://yangboya123.github.io/ui-components/library.html?component=popover)
- [侧边抽屉 · Sheet](https://yangboya123.github.io/ui-components/library.html?component=sheet)
- [确认弹窗 · Alert Dialog](https://yangboya123.github.io/ui-components/library.html?component=alert-dialog)
- [折叠区块 · Collapsible](https://yangboya123.github.io/ui-components/library.html?component=collapsible)
- [切换按钮组 · Toggle Group](https://yangboya123.github.io/ui-components/library.html?component=toggle-group)
- [组合输入框 · Input Group](https://yangboya123.github.io/ui-components/library.html?component=input-group)
- [密码输入框 · Password Input](https://yangboya123.github.io/ui-components/library.html?component=password-input)
- [验证码输入 · Input OTP](https://yangboya123.github.io/ui-components/library.html?component=input-otp)
- [搜索选择框 · Combobox](https://yangboya123.github.io/ui-components/library.html?component=combobox)
- [加载指示器 · Spinner](https://yangboya123.github.io/ui-components/library.html?component=spinner)
- [滚动区域 · Scroll Area](https://yangboya123.github.io/ui-components/library.html?component=scroll-area)
- [按钮组合 · Button Group](https://yangboya123.github.io/ui-components/library.html?component=button-group)
- [表单字段 · Field](https://yangboya123.github.io/ui-components/library.html?component=field)
- [日历 · Calendar](https://yangboya123.github.io/ui-components/library.html?component=calendar)
- [固定宽高比 · Aspect Ratio](https://yangboya123.github.io/ui-components/library.html?component=aspect-ratio)
- [键盘快捷键 · Keyboard Key](https://yangboya123.github.io/ui-components/library.html?component=kbd)

## 安装

在已配置 shadcn registry 的 React + Tailwind 项目中安装一个或多个组件：

```bash
npx shadcn@latest add yangboya123/ui-components/button
npx shadcn@latest add yangboya123/ui-components/tabs
npx shadcn@latest add yangboya123/ui-components/dialog
```

也可一次添加整套：

```bash
npx shadcn@latest add yangboya123/ui-components/command-palette yangboya123/ui-components/ai-prompt-composer yangboya123/ui-components/workflow-run-monitor yangboya123/ui-components/button yangboya123/ui-components/badge yangboya123/ui-components/card yangboya123/ui-components/input yangboya123/ui-components/textarea yangboya123/ui-components/switch yangboya123/ui-components/tabs yangboya123/ui-components/accordion yangboya123/ui-components/progress yangboya123/ui-components/alert yangboya123/ui-components/dialog yangboya123/ui-components/empty-state yangboya123/ui-components/skeleton yangboya123/ui-components/separator yangboya123/ui-components/checkbox yangboya123/ui-components/select yangboya123/ui-components/radio-group yangboya123/ui-components/slider yangboya123/ui-components/avatar yangboya123/ui-components/breadcrumb yangboya123/ui-components/table yangboya123/ui-components/pagination yangboya123/ui-components/tooltip yangboya123/ui-components/toast yangboya123/ui-components/orb-presence yangboya123/ui-components/bento-workspace yangboya123/ui-components/glass-prompt yangboya123/ui-components/terminal-workbench yangboya123/ui-components/change-review yangboya123/ui-components/focus-timeline yangboya123/ui-components/data-grid yangboya123/ui-components/multi-select yangboya123/ui-components/file-dropzone yangboya123/ui-components/notification-center yangboya123/ui-components/stepper yangboya123/ui-components/date-range yangboya123/ui-components/activity-heatmap yangboya123/ui-components/split-pane yangboya123/ui-components/model-switchboard yangboya123/ui-components/signal-explorer yangboya123/ui-components/agent-flow yangboya123/ui-components/context-deck yangboya123/ui-components/dropdown-menu yangboya123/ui-components/popover yangboya123/ui-components/sheet yangboya123/ui-components/alert-dialog yangboya123/ui-components/collapsible yangboya123/ui-components/toggle-group yangboya123/ui-components/input-group yangboya123/ui-components/password-input yangboya123/ui-components/input-otp yangboya123/ui-components/combobox yangboya123/ui-components/spinner yangboya123/ui-components/scroll-area yangboya123/ui-components/button-group yangboya123/ui-components/field yangboya123/ui-components/calendar yangboya123/ui-components/aspect-ratio yangboya123/ui-components/kbd
```

组件源码使用 React 和 Tailwind CSS，不引入图标包或运行时组件库。交互组件包含客户端边界指令，适用于 Next.js App Router；应用服务、数据请求与认证由使用项目连接。

## 高级产品界面

- [Model Switchboard · 模型路由面板](https://yangboya123.github.io/ui-components/library.html?component=model-switchboard)
- [Signal Explorer · 实时信号分析](https://yangboya123.github.io/ui-components/library.html?component=signal-explorer)
- [Agent Flow · 智能体编排图](https://yangboya123.github.io/ui-components/library.html?component=agent-flow)
- [Context Deck · 上下文资料栈](https://yangboya123.github.io/ui-components/library.html?component=context-deck)

## 实用产品组件

- [Data Grid · 数据筛选表格](https://yangboya123.github.io/ui-components/library.html?component=data-grid)
- [Multi Select · 多选搜索器](https://yangboya123.github.io/ui-components/library.html?component=multi-select)
- [File Dropzone · 文件上传区](https://yangboya123.github.io/ui-components/library.html?component=file-dropzone)
- [Notification Center · 通知中心](https://yangboya123.github.io/ui-components/library.html?component=notification-center)
- [Workflow Stepper · 工作流步骤导航](https://yangboya123.github.io/ui-components/library.html?component=stepper)
- [Date Range · 日期范围选择器](https://yangboya123.github.io/ui-components/library.html?component=date-range)
- [Activity Heatmap · 活跃度热力图](https://yangboya123.github.io/ui-components/library.html?component=activity-heatmap)
- [Resizable Split Pane · 可调节分栏](https://yangboya123.github.io/ui-components/library.html?component=split-pane)

## 常用组件

| 组件 | 用途 |
| --- | --- |
| Button / Badge / Card | 操作、状态和内容布局 |
| Input / Textarea / Switch | 表单输入与布尔设置 |
| Tabs / Accordion item / Dialog | 内容切换、渐进披露和模态流程 |
| Progress / Alert / Skeleton | 进度、状态反馈和加载占位 |
| Empty state / Separator | 空结果引导和内容分隔 |
| Command palette / AI prompt composer / Workflow run monitor | 应用级交互界面 |

每项支持 Tailwind class 覆盖；交互组件提供受控/非受控状态，具体 API 见对应源码的导出类型和 props。

### 新设计方向

| 组件 | 结构与用途 |
| --- | --- |
| Orb Presence | AI 状态光球、减少动效、暂停/继续 |
| Bento Workspace | 不对称工作台，多种信息块和进度 |
| Glass Prompt | 玻璃质感提示词输入，Ask/Build 模式 |
| Terminal Workbench | 编辑器式文件标签与代码预览 |
| Change Review | 代码差异、接受、拒绝及撤销 |
| Focus Timeline | 波形进度、阶段选择与键盘调节 |

六个组件可在在线目录搜索中文名或英文名，打开详情即可预览、复制 React / HTML 源码或安装命令。

设计参考和方向说明见 [design directions](docs/design-directions.md)。

## 在线目录

使用 React 筛选集中查看具备预览与可安装源码的组件。全部 62 个安装项见 [React 安装目录](https://yangboya123.github.io/ui-components/registry.html)，每项均支持真实 React 预览、复制安装命令和查看源码。

搜索并预览 619 个独立组件系列及 3,803 款样式，调整颜色与尺寸，复制 HTML/CSS/JavaScript 或 React 示例。页面的原型反馈不连接真实业务后端。

## React 真实预览

公开预览使用 `registry/ui/` 源码编译生成的 `react-preview.js` 和 `react-preview.css`，不需要 CDN。React 模式渲染真实组件；HTML 模式渲染独立 HTML 示例。构建由 [preview-build workflow](.github/workflows/preview-build.yml) 检查。

## 本地浏览

直接打开 `gallery.html` 即可浏览。同目录需要保留 `components.js` 与 `studio.js`。

## 开发与贡献

- [React 组件 API](docs/registry-components.md)
- [组件编写指南](docs/component-authoring.md)
- [贡献说明](CONTRIBUTING.md)
- [进阶组件目录](ADVANCED.md)
- [验收范围与记录](AUDIT.md)

提交组件时请说明真实使用场景、键盘交互、无障碍语义、加载/错误/空状态和运行验证方式。
