# React Registry API

所有 registry 项均为 React + Tailwind 源码，可独立安装。命令格式：

```bash
npx shadcn@latest add yangboya123/ui-components/<name>
```

交互组件需要客户端渲染；Next.js App Router 中源文件带有 `"use client"`。基础视觉组件不引入第三方运行时依赖，支持 `className` 的组件可覆盖默认样式；交互组件的具体输入以其导出类型为准。

| 安装名 | 导出 | 主要 props |
| --- | --- | --- |
| `button` | `Button` | `variant`: primary/secondary/outline/ghost/destructive；`size`: sm/md/lg/icon；原生 button props |
| `badge` | `Badge` | `variant`: neutral/success/warning/danger/info |
| `card` | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` | 原生 HTML 属性和 `className` |
| `input` | `Input` | 原生 input props、`type`、`aria-invalid` |
| `textarea` | `Textarea` | 原生 textarea props |
| `switch` | `Switch` | 必填 `label`；`checked` 或 `defaultChecked`；`onCheckedChange` |
| `tabs` | `Tabs` | `tabs`、必填 `label`、`value/defaultValue`、`onValueChange` |
| `accordion` | `AccordionItem` | `title`、`children`、`defaultOpen` |
| `progress` | `Progress` | 必填 `value`；`max`、`label` |
| `alert` | `Alert` | 必填 `title`；`variant`、`role`、描述 children |
| `dialog` | `Dialog` | 必填 `title`、`children`；受控 `open` 或非受控 `defaultOpen`、`onOpenChange` |
| `empty-state` | `EmptyState` | 必填 `title`、`description`；可选 `icon`、`action` |
| `skeleton` | `Skeleton` | 原生 div props；尊重减少动态效果设置 |
| `separator` | `Separator` | `orientation`、`decorative` |
| `checkbox` | `Checkbox` | 必填 `label`；受控/非受控 checked 和 `onCheckedChange` |
| `select` | `Select` | 原生 select props 与 option children |
| `radio-group` | `RadioGroup` | 必填 `label/name/options`；受控/非受控 value |
| `slider` | `Slider` | 必填 `label`；`min/max/step/value` |
| `avatar` | `Avatar` | 必填 `name`；可选 `src`、`size`，图片失败会回退 initials |
| `breadcrumb` | `Breadcrumb` | `items`、`label`、`separator` |
| `table` | `Table`, `TableCaption`, `TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell` | 原生 table 属性；列标题默认 `scope=col` |
| `pagination` | `Pagination` | 必填 `page/pageCount/onPageChange` |
| `tooltip` | `Tooltip` | 必填 `content/children`；键盘焦点和 hover 均可触发 |
| `toast` | `Toast` | 必填 `title`；可选 `description/variant/onDismiss` |
| `command-palette` | `CommandPalette` | `actions`、`onAction`、`placeholder`、`className` |
| `ai-prompt-composer` | `AIPromptComposer` | `models`、异步 `onSubmit(PromptRequest)`、`className`；回调包含实际 File 对象 |
| `workflow-run-monitor` | `WorkflowRunMonitor` | `title/runLabel/steps/activeStep/paused/status/estimate`、`onPausedChange/onRetry`、`className` |

| `orb-presence` | `OrbPresence` | `name`、`initialState`、`className` |
| `bento-workspace` | `BentoWorkspace` | `title`、`data`（项目、进度、历史、评审、活动和任务数据）、`action`、`className` |
| `glass-prompt` | `GlassPrompt` | `onSubmit(prompt, mode)`、`className` |
| `terminal-workbench` | `TerminalWorkbench` | `files`（文件名、语言、行数组）、`title`、`onSelect`、`className` |
| `change-review` | `ChangeReview` | `file`、`before`、`after`、`onDecision`、`className` |
| `focus-timeline` | `FocusTimeline` | `initialValue`、`onChange`、`className` |

所有 62 个组件支持 [真实 React 在线预览](https://yangboya123.github.io/ui-components/registry.html)，使用与安装源码相同的组件进行生产构建。

查看 [逐组件在线文档](https://yangboya123.github.io/ui-components/library.html)，包含可复制的完整示例与 API 类型。

## 产品级组件

- [Data Grid](https://yangboya123.github.io/ui-components/library.html?component=data-grid) — Pass stable row IDs and column definitions; sorting, search and selection operate on the supplied rows.
- [Multi Select](https://yangboya123.github.io/ui-components/library.html?component=multi-select) — Use value and onValueChange for controlled forms; disabled options cannot be removed or selected.
- [File Dropzone](https://yangboya123.github.io/ui-components/library.html?component=file-dropzone) — The callback returns actual File objects; upload them with your own service. The browser does not upload them by default.
- [Notification Center](https://yangboya123.github.io/ui-components/library.html?component=notification-center) — Supply notification data and update it in onChange; read and dismiss actions never mutate the supplied array.
- [Workflow Stepper](https://yangboya123.github.io/ui-components/library.html?component=stepper) — Controlled current step. Applications can validate before accepting onStepChange.
- [Date Range](https://yangboya123.github.io/ui-components/library.html?component=date-range) — Use ISO date strings and controlled value; native browser calendars support locale-specific input.
- [Activity Heatmap](https://yangboya123.github.io/ui-components/library.html?component=activity-heatmap) — Supply one record per date in chronological order. Selection provides the original day data.
- [Resizable Split Pane](https://yangboya123.github.io/ui-components/library.html?component=split-pane) — The controlled size callback reports percentages. On narrow screens panels stack vertically.

## 高级产品界面

- [Model Switchboard](https://yangboya123.github.io/ui-components/library.html?component=model-switchboard) — Supply model metadata and use value/onValueChange to connect the selected profile to an actual inference provider.
- [Signal Explorer](https://yangboya123.github.io/ui-components/library.html?component=signal-explorer) — Supply numeric series by period. Each bar pair is keyboard-accessible and emits the selected original sample.
- [Agent Flow](https://yangboya123.github.io/ui-components/library.html?component=agent-flow) — Supply stages and node statuses from your own workflow. selectedId/onSelect integrates the inspector into external state.
- [Context Deck](https://yangboya123.github.io/ui-components/library.html?component=context-deck) — Use included/onIncludedChange for controlled selection and onSelect to connect to a source viewer.

## 示例

```tsx
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs } from "@/components/ui/tabs";

export function AccountPanel() {
  return (
    <Card>
      <CardHeader><CardTitle>Account</CardTitle></CardHeader>
      <CardContent>
        <Tabs
          label="Account sections"
          defaultValue="profile"
          tabs={[
            { value: "profile", label: "Profile", content: <p>Profile settings</p> },
            { value: "security", label: "Security", content: <p>Security settings</p> },
          ]}
        />
        <Button className="mt-4">Save changes</Button>
      </CardContent>
    </Card>
  );
}
```

Controlled switch:

```tsx
"use client";

import { useState } from "react";
import { Switch } from "@/components/ui/switch";

export function NotificationsSetting() {
  const [enabled, setEnabled] = useState(false);
  return <Switch label="Email notifications" checked={enabled} onCheckedChange={setEnabled} />;
}
```

## Accessibility

Use visible labels for form fields and meaningful button text. The Switch requires an accessible label. Tabs supplies tab, tablist and tabpanel semantics, arrow-key navigation, and roving tab focus. Dialog uses the browser's native modal dialog and Escape behavior. AccordionItem uses native `details/summary`. For icon-only Button instances, pass an `aria-label`.

## 基础组件扩展

| 安装名 | 组件 | 能力 |
| --- | --- | --- |
| `dropdown-menu` | 下拉菜单 | Action menu with keyboard navigation, disabled items, outside dismissal and selection callbacks. |
| `popover` | 弹出浮层 | Non-modal contextual panel with Escape, outside dismissal and return-to-trigger focus. |
| `sheet` | 侧边抽屉 | Native modal drawer with focus restoration, Escape to close and a close control. |
| `alert-dialog` | 确认弹窗 | Explicit confirmation with initial cancel focus, native modal behavior and confirm callback. |
| `collapsible` | 折叠区块 | Native details disclosure with a clear summary and optional initially expanded state. |
| `toggle-group` | 切换按钮组 | Single- or multiple-selection toggle buttons with aria-pressed state and controlled value. |
| `input-group` | 组合输入框 | Native text input with prefix, suffix and accessible label; forwards native input props. |
| `password-input` | 密码输入框 | Native password input with a labelled show/hide control, autocomplete and input props. |
| `input-otp` | 验证码输入 | One accessible numeric input styled as segmented verification code cells, allowing typing and paste. |
| `combobox` | 搜索选择框 | Searchable single selection with accessible combobox/listbox semantics and arrow-key selection. |
| `spinner` | 加载指示器 | Indeterminate loading indicator with accessible status label and reduced-motion support. |
| `scroll-area` | 滚动区域 | Native keyboard-scrollable region with an accessible name and configurable content height. |
| `button-group` | 按钮组合 | Connected native action buttons with horizontal or vertical layout and individual disabled states. |
| `field` | 表单字段 | Accessible label, help text and validation message with forwarded ARIA bindings for a custom control. |
| `calendar` | 日历 | Month navigation and single-date selection with localized date labels and optional controlled ISO value. |
| `aspect-ratio` | 固定宽高比 | Responsive content container with an adjustable aspect ratio and native CSS sizing. |
| `kbd` | 键盘快捷键 | Semantic keyboard key labels with optional compact grouping. |
