# React 实战组合示例

这些独立的 React + Tailwind 示例展示如何组合组件，而非仅展示静态外观。它们使用本地假数据，不连接服务端。

| 示例 | 组件 | 功能 |
| --- | --- | --- |
| [AI 工作台](ai-workspace.tsx) | AI Prompt Composer, Workflow Run Monitor | 输入、运行、暂停、重试、完成状态 |
| [运营工作台](operations-workspace.tsx) | Data Grid, Notification Center | 多选、批量归档、状态同步、通知 |

在已初始化 shadcn、React 19、Tailwind 的项目中安装：

```bash
npx shadcn@latest add yangboya123/ui-components/ai-prompt-composer yangboya123/ui-components/workflow-run-monitor
npx shadcn@latest add yangboya123/ui-components/data-grid yangboya123/ui-components/notification-center
```

复制对应 TSX 文件到你的项目，通过默认导出渲染。例子采用 `@/components/ui/` 路径；如别名不同，请改为你的安装目录。真实应用需将本地模拟逻辑替换为自己的 API、验证、授权和错误处理。CI 在干净的 TypeScript 项目中编译这些示例。
