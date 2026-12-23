# UI Components

[打开在线组件库](https://yangboya123.github.io/ui-components/) · [查看源码](https://github.com/yangboya123/ui-components) · MIT License

![组件库使用流程：选择组件、调整样式、复制代码](docs/usage-guide.svg)

## 在线使用

1. 搜索或浏览组件，打开 **Preview & code** 查看预览。
2. 切换结构、颜色和尺寸，确认布局与交互。
3. 复制 HTML/CSS/JavaScript，或选择 React + Tailwind 示例。

在线预览用于展示外观和前端原型。登录、支付、上传、保存等业务能力需在目标项目中连接自己的服务。

## 安装 React 组件

仓库提供 shadcn 兼容 registry，可把组件源码添加到已配置 React 与 Tailwind CSS 的项目：

```bash
npx shadcn@latest add https://raw.githubusercontent.com/yangboya123/ui-components/main/r/command-palette.json
npx shadcn@latest add https://raw.githubusercontent.com/yangboya123/ui-components/main/r/ai-prompt-composer.json
npx shadcn@latest add https://raw.githubusercontent.com/yangboya123/ui-components/main/r/workflow-run-monitor.json
```

导入示例：

```tsx
import { CommandPalette } from "@/components/ui/command-palette";

export default function Page() {
  return <CommandPalette />;
}
```

交互组件包含 `use client` 指令，适用于 Next.js App Router。组件以 Tailwind 工具类实现，不额外依赖图标包。

## 本地浏览

直接打开 `index.html` 即可浏览。页面从同目录加载 `components.js` 和 `studio.js`。

## 参与改进

- [组件编写指南](docs/component-authoring.md)
- [贡献说明](CONTRIBUTING.md)
- [进阶组件目录](ADVANCED.md)
- [历史复核记录](AUDIT.md)

提交新组件时，请说明具体使用场景，保证不同方案在结构或交互上有区别，并提供完整的状态反馈。
