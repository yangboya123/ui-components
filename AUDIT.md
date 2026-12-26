# UI 组件目录验收记录

## 当前内容

- 619 个去重后的组件系列、1,353 条原始模板、3,793 套样式，全部保留可预览与复制。
- 62 个 shadcn registry React + Tailwind 组件：41 个基础/交互组件、3 个应用级组件、6 个当代设计方向、8 个产品级交互组件和 4 个高级产品界面。
- MIT 许可证。

## 最近一次自动验收

GitHub Actions 最近一次完整运行通过，检查包含：

- Registry JSON 校验、全部 62 个安装项的源码存在检查。
- 在干净 React 19 + Tailwind 项目中通过 shadcn 命令安装全部 62 项，并运行严格 TypeScript 检查。
- 在线目录的计数、搜索、收藏、详情面板、复制代码模式、主题与语言切换。
- 390px 窄屏横向溢出检查。
- React 安装目录搜索、预览筛选和详情深链接。
- 全部 62 个公开 React 预览在 390px 和 1200px 下真实渲染，无横向溢出；62 个 React 目录入口与源码预览同步。
- 通过 Tailwind CSS 编译真实 React 组件样式，检查高级组件的移动端、桌面宽度、自定义数据和回调。
- 3,793 套预览的加载、空白内容和运行时脚本错误。
- 每套预览内全部可交互控件的可访问名称、ARIA 自定义控件键盘焦点，以及控件触发后的脚本错误和响应反馈。

这些是可重复的自动验收项，不代表已经做了所有浏览器版本、屏幕阅读器和产品业务后端的人工验收。上传、保存、支付等服务仍需由使用项目接入。

## 历史记录

较早的历史扫描针对 1,007 个系列、2,718 套设计，曾记录 603 套未观察到点击变化和 31 组疑似非语义控件。它早于目前的修复和扩充，不能用作当前未解决问题计数。

完整历史扫描：[audit-report.json](audit-report.json)。后续旧记录：[followup-report.json](followup-report.json)。

## 人工发布前复核

对真实产品业务应额外测试：屏幕阅读器、Safari/Firefox、窄屏真实设备、服务端成功与失败状态、键盘用户流程和项目自定义 Tailwind 配置。

## 参考

- [React registry 组件 API](docs/registry-components.md)
- [组件编写指南](docs/component-authoring.md)
- [贡献说明](CONTRIBUTING.md)

新增产品级交互回归：数据搜索及选择、多选增删、文件选择及移除、通知已读、步骤切换、日期清除、热力图选择与分栏键盘调节。

## Visual and accessibility evidence

The visual workflow renders every HTML design in the actual compact preview (with pixel-paint and fit checks), captures contact sheets, and checks all React components with axe WCAG 2.0/2.1 A/AA rules plus desktop and mobile screenshots. Artifacts contain the complete screenshot set and machine-readable results. Animation variants retain visible content when reduced motion is enabled. Automated tests evaluate rendering and accessibility rules rather than subjective aesthetic taste.

## Refined 设计回归

49 个精修版本逐一使用独立源码在浏览器内验证交互，禁止使用通用假反馈脚本；包含表单验证、筛选与排序、键盘菜单、文件选择、分页、编辑、取消、撤销及状态驱动动效。现有新增模板保留在各自功能系列中；单独统计 619 个目录系列、1,353 条模板及 3,793 款样式。


### 全库 Skill 审查

- 1,353 条原始模板及 3,793 种 HTML 样式统一经过按用途区分的 Craft 规则；预览与复制源码使用同一个转换入口。
- 自动统计实际修改的字号、布局、间距、层级、阴影、对比度及动效声明，并检查每个样式的输出标记。
- 62 个 React 源码逐一检查，小于设计基准的文字已同步调整至可读尺寸；文档、实际安装源码、预览包保持一致。
- 特效和手工精修保留原本视觉语言；自动检查不等于逐一人工审美认证。
