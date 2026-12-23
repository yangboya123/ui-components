# 进阶组件目录

当前记录包含 **11 个组件系列、27 套设计**：8 个系列各含 3 种结构方案，另有 3 个 Studio 组件各提供 1 套独立方案。设计应在布局、信息组织或交互方式上不同；配色应作为组件可调样式处理。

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
| Spatial signal lab | 轨道控制台、极光驾驶舱、光束工作流 | 聚焦代理、切换主信号、推进流程 |
| Luminous launch stage | 极光主体、聚光编辑版式、棱镜 Bento | 进入工作区、打开内容、加入工作室 |
| Constellation navigator | 环形停靠栏、连线地图、聚焦星群 | 选择节点、打开线程、新增工作区操作 |

## React registry 组件

三个可安装的组件位于 `registry/ui/`：Command palette、AI prompt composer、Workflow run monitor。它们各提供独立的 TSX 源文件，并在根目录 `registry.json` 中登记。

使用 shadcn CLI 安装：

```bash
npx shadcn@latest add yangboya123/ui-components/command-palette
npx shadcn@latest add yangboya123/ui-components/ai-prompt-composer
npx shadcn@latest add yangboya123/ui-components/workflow-run-monitor
```

## 设计参考与边界

- [Magic UI](https://magicui.design)：动效和开发者界面的视觉处理。
- [Aceternity UI](https://ui.aceternity.com)：分层光影、立体表面和动画构思。
- [shadcn/ui](https://ui.shadcn.com)：组件组合、源码分发与无障碍实践。

这些项目用于设计和交付方式参考。本仓库组件为独立实现，没有复制第三方源码、图片或作品。预览行为是前端原型，不代表真实服务已接通。
