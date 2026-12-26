# 进阶组件目录

在线目录当前合并 **619 个独立组件系列、3,803 款样式**（1,353 条原始模板）。本页列出 11 个有代表性的 Studio 系列作为精选入口，不是全库清单。每个系列内的设计方案应在布局、信息组织或交互方式上有区别；颜色作为可调样式提供。

| 组件系列 | 方案方向 | 主要交互 |
| --- | --- | --- |
| Workspace launcher | 命令搜索、导航侧栏、悬浮切换器 | 搜索筛选、键盘导航、切换或新增工作区 |
| Plan comparison | 编辑式套餐、深色套餐堆叠、功能矩阵 | 月付/年付切换、价格更新、套餐选择 |
| Release cockpit | 终端、发布流水线、实时状态面板 | 暂停/继续、推进部署、刷新状态 |
| Ticket checkout | 海报票券、分栏结账、撕线票券 | 选择票种、调整数量、更新金额 |
| Capacity planner | 资源泳道、容量环、团队看板 | 新增任务、调整容量、切换周期、角色筛选 |
| Learning journey | 路线地图、课程面板、里程碑卡片 | 继续课程、更新进度、展开课程、完成里程碑 |
| Signal dashboard | 玻璃分析、管理摘要、指标卡 | 切换周期、更新指标、刷新和导出反馈 |
| Thinking orb | 棱镜核心、液态玻璃、星点阵列 | 切换 AI 状态、暂停动效、切换专注模式 |
| Command palette | 深色快捷操作面板 | 搜索筛选、上下键选择、回车执行、Esc 清空 |
| AI prompt composer | 模型选择与上下文设置 | 切换模型、上下文/推理选项、网页搜索、提交反馈 |
| Workflow run monitor | AI 多阶段运行时间线 | 暂停/继续、重试、查看各步骤状态 |

## React registry 组件

九个应用级组件位于 `registry/ui/`：Command palette、AI prompt composer、Workflow run monitor、Orb Presence、Bento Workspace、Glass Prompt、Terminal Workbench、Change Review 和 Focus Timeline。它们各提供独立的 TSX 源文件，并在根目录 `registry.json` 中登记。

使用 shadcn CLI 安装：

```bash
npx shadcn@latest add yangboya123/ui-components/command-palette
npx shadcn@latest add yangboya123/ui-components/ai-prompt-composer
npx shadcn@latest add yangboya123/ui-components/workflow-run-monitor
```

## 当代设计方向

六个组件对应不同的信息结构与使用场景：状态光球、非对称工作台、玻璃提示词输入、文件工作台、代码审阅和可调节进度时间轴。完整方向说明见 [design directions](docs/design-directions.md)。

## 设计参考与边界

- [Magic UI](https://magicui.design)：动效和开发者界面的视觉处理。
- [Aceternity UI](https://ui.aceternity.com)：分层光影、立体表面和动画构思。
- [shadcn/ui](https://ui.shadcn.com)：组件组合、源码分发与无障碍实践。

这些项目用于设计和交付方式参考。本仓库组件为独立实现，没有复制第三方源码、图片或作品。预览行为是前端原型，不代表真实服务已接通。

## 原创交互研究

- [批量选择操作条](https://yangboya123.github.io/ui-components/gallery.html?component=Contextual%20selection%20bar)：选择、归档、撤销。
- [章节时间轴](https://yangboya123.github.io/ui-components/gallery.html?component=Chapter%20scrubber)：滑动定位、章节跳转和键盘操作。
- [内联版本历史](https://yangboya123.github.io/ui-components/gallery.html?component=Inline%20revision%20history)：展开历史、恢复和撤销。
