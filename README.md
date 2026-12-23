# UI Components

[打开在线组件库](https://yangboya123.github.io/ui-components/) · [查看源码](https://github.com/yangboya123/ui-components) · MIT License

![组件库使用流程：选择组件、调整样式、复制代码](docs/usage-guide.svg)

## 使用方式

1. 在组件库中搜索或浏览组件，打开 **Preview & code** 查看预览。
2. 切换结构、颜色和尺寸，先确认实际效果。
3. 复制 HTML/CSS/JavaScript 代码，或选择 React + Tailwind 版本。React 版本需要目标项目已安装 React，并配置 Tailwind CSS。

在线预览用于展示组件外观和交互原型。接入真实业务时，请按项目需要连接数据、登录和服务端逻辑。

## 安装组件

组件可复制到自己的 React + Tailwind 项目中，通过 shadcn CLI 添加：

```bash
npx shadcn@latest add yangboya123/ui-components/command-palette
npx shadcn@latest add yangboya123/ui-components/ai-prompt-composer
npx shadcn@latest add yangboya123/ui-components/workflow-run-monitor
```

添加后从项目配置的组件目录导入，例如：

```tsx
import { CommandPalette } from "@/components/ui/command-palette";

export default function Page() {
  return <CommandPalette />;
}
```

组件使用 Tailwind CSS 工具类，不依赖额外图标包。动态交互组件包含 `use client` 指令，适用于 Next.js App Router。

## 本地使用

直接打开 `index.html` 即可浏览。页面会从同目录加载 `components.js` 和 `studio.js`。

## 设计参考

本项目的原创实现参考了 [Magic UI](https://magicui.design/)、[Aceternity UI](https://ui.aceternity.com/) 和 [shadcn/ui](https://ui.shadcn.com/) 的组件组织与交互思路。

## 项目记录

- [全量目录审查](AUDIT.md)
- [审查结果](audit-report.json)
- [进阶组件记录](ADVANCED.md)
- [后续复核记录](followup-report.json)

## 进阶组件

仓库收录多类原创进阶设计，包含 AI 工作流、应用控制台、数据展示和常见产品交互。组件目录与复核范围见 [ADVANCED.md](ADVANCED.md) 和 [AUDIT.md](AUDIT.md)。
