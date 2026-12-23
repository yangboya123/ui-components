# UI Components — 全量质量检查 / Quality audit

已覆盖 **1007 个组件、2718 套设计**，保留原有条目。

## 测试结果

| 检查项 | 修复前 | 修复后 |
| --- | ---: | ---: |
| 预览空白 | 0 | 0 |
| 捕获脚本运行异常 | 0 | 0 |
| 预览缩放低于 55% | 4 | 0 |
| 检测到的隐藏文本裁切 | 0 | 0 |
| 检测到的图片加载失败 | 0 | 0 |
| 点击后未检测到可见状态变化（待复核） | 645 | 603 |
| 疑似非语义自定义控件（待复核） | 55 | 31 |
| 检测到至少一次点击变化 | 105 | 246 |

脚本与内联事件语法扫描：0 个异常。839 个组件内不同设计复用相同 HTML 结构；这不等于视觉完全相同。

修复了日历、应用切换网格的预览尺寸，以及复选、单选、开关、评分、分页、数量、菜单、复制、加载与多选等局部交互。

## 各分类复核情况

| 分类 | 组件 | 设计 | 待复核设计 |
| --- | ---: | ---: | ---: |
| Buttons & actions | 88 | 257 | 184 |
| Cards & media | 182 | 494 | 71 |
| Data display | 208 | 576 | 32 |
| Inputs & forms | 180 | 484 | 102 |
| Navigation | 77 | 204 | 31 |
| Overlays & feedback | 124 | 333 | 110 |
| Page sections | 89 | 235 | 92 |
| Visual effects | 59 | 135 | 9 |

## 待人工复核的组件（238 类，631 套）

以下是自动测试标记，**不是全部已证实的交互故障**。静态展示型组件、业务动作按钮（支付、登录、打开页面等）需要接入使用者自己的业务逻辑；重复点击已选项也可能正常无变化。

| 组件 | 涉及设计 | 被标记的控件示例 |
| --- | ---: | --- |
| Gradient CTA | 3 | Start free trial |
| Button group | 3 | Day / CSV |
| Split actions | 3 | Publish / more |
| Icon toolbar | 3 | on / BUTTON |
| Floating actions | 3 | big |
| Loading button | 3 | Saving… / Saved |
| Danger zone | 3 | Archive / Delete |
| Add to cart | 3 | BUTTON / Add to cart |
| Follow button | 3 | btn |
| Floating stack | 3 | BUTTON / pri |
| Gradient border | 3 | Upgrade to Pro |
| Shine button | 3 | Deploy to production |
| Button sizes | 3 | Small / Compact / Default / Large / Ghost / Soft |
| Sticky CTA bar | 3 | Compare / Continue |
| Upload actions | 3 | Choose files |
| Share row | 3 | Copy link |
| Bulk actions | 3 | Label / Assign / BUTTON |
| Save bar | 3 | Discard / Save |
| Progress button | 3 | Uploading 68% Upload complete |
| Stateful button | 3 | Place order / Processing / Done / Retry |
| Pill filters | 3 | All 169 / New |
| Inline toolbar | 3 | B / I / U / BUTTON |
| Commerce card | 3 | Add |
| Member card | 3 | Message |
| Integration card | 3 | Connect |
| File card | 3 | btn icon xs gh |
| Order summary | 3 | Pay securely |
| Course card | 3 | Continue learning |
| Job card | 3 | Apply now |
| Attachment | 3 | btn icon xs gh |
| Download card | 3 | Download |
| Media object | 3 | btn icon xs gh |
| Featured plan | 3 | Start free trial |
| Wallet balance | 3 | Top up / Withdraw |
| Seat picker | 3 | Confirm |
| Playlist card | 3 | btn icon xs pri |
| Table empty | 3 | Add payment method |
| Calendar heatmap | 3 | d |
| Month calendar | 3 | 30 / 1 / 2 / 3 / 4 |
| Floating label | 3 | Continue |
| Input with icon | 3 | tail |
| Textarea with counter | 3 | Post |
| Checkbox list | 3 | Save changes |
| Single slider | 3 | Monthly budget |
| Range slider | 3 | 未命名控件 |
| Card input | 3 | Pay $250 |
| Date picker | 3 | btn icon xs gh / Confirm |
| Swatch picker | 3 | Copy |
| Quiz options | 3 | Next question |
| NPS scale | 3 | Send |
| Comment composer | 3 | Comment |
| Login form | 3 | Sign in / Google / GitHub |
| Sign up form | 3 | Continue |
| Payment form | 3 | Pay $144.00 |
| Coupon input | 3 | Apply |
| Invite form | 3 | btn pri |
| Prompt input | 3 | btn icon xs gh / btn pri icon xs |
| Filters panel | 3 | Show 24 results |
| Autosave | 3 | Sync |
| Two column form | 3 | Cancel / Save |
| Newsletter inline | 3 | Subscribe |
| Contact form | 3 | Send message |
| Booking form | 3 | Confirm 11:30 · Tue 22 |
| Survey form | 3 | Next |
| Toggle group | 3 | on / BUTTON |
| Wizard step | 3 | Back / Continue |
| Breadcrumb path | 3 | Copy path |
| Sidebar nav | 3 | Upgrade |
| Navbar search | 3 | Invite |
| Page numbers | 3 | Next page |
| Menu with sections | 3 | New document ⌘N / New folder / Rename F2 / Delete ⌫ |
| Filter tabs | 3 | Bug / All 24 / Open 9 / Mine 4 / Closed |
| Quick switcher | 3 | tokens.css /styles / tokens.json /config / Generate tokens from brand ⌘G |
| Modal | 4 | Invite teammate ＋ / Cancel / Send invite |
| Form modal | 3 | Cancel / Create project |
| Destructive dialog | 3 | Cancel / Delete forever |
| Success modal | 3 | View receipt |
| Side drawer | 3 | Mark complete |
| Filter drawer | 3 | Apply |
| Popover menu | 3 | View profile / Send message / Mute updates |
| Context menu | 3 | Copy ⌘C / Cut ⌘X / Search selection / Add link |
| Promo banner | 3 | Upgrade |
| Empty inbox | 3 | Notification settings |
| Server error | 3 | Retry / Status page |
| 404 page | 3 | btn sm pri |
| Session expired | 3 | Sign in again / Export draft |
| Cookie consent | 3 | Essential only / Accept all |
| Permission prompt | 3 | Don't allow / Allow |
| Feedback widget | 3 | Send |
| Retry card | 3 | Retry / Details |
| Upload modal | 3 | Cancel / Upload 1 file |
| Centered hero | 3 | Browse components / Get the code |
| Split hero | 3 | Start building |
| Pricing section | 3 | Start / Choose / Contact |
| CTA band | 3 | Get Atlas free → |
| Subscribe band | 3 | Subscribe |
| Contact section | 3 | Send message |
| Waitlist hero | 3 | Join |
| Auth split panel | 3 | Sign in |
| Billing page | 3 | Manage |
| Profile page | 3 | Follow |
| Empty dashboard | 3 | Connect source / Import |
| Checkout page | 3 | Pay $618.03 |
| Onboarding steps | 3 | Next |
| Not-found page | 3 | Back to gallery |
| Ripple button | 3 | Press and hold |
| Shine sweep | 3 | Get Atlas Pro |
| Primary button | 3 | Get started |
| Glass button | 3 | Get started |
| Soft tint button | 3 | Get started |
| Ink button | 3 | Get started |
| Outline button | 3 | Get started |
| Ghost button | 3 | Get started |
| Button · size ladder | 3 | XS / Small / Medium / Large / b lg sq pri |
| Buttons with icons | 3 | Export / Continue / more / star / Inbox |
| Glass button pair | 3 | Watch demo / Pricing |
| Shine sweep button | 3 | Deploy to production |
| Gradient ring button | 3 | Upgrade to Pro |
| Split menu button | 3 | Publish / caret |
| Button loading states | 3 | Save / Saving… / Saved |
| Icon action rail | 3 | on / BUTTON |
| FAB speed dial | 3 | big |
| Filter bar · chips | 3 | Filters |
| Comment thread · nested | 3 | Send |
| Coupon card | 3 | Use |
| Wallet panel | 3 | Top up / Send / History |
| Booking card | 3 | Confirm booking |
| Ripple button · kit | 3 | Generate |
| Shine sweep · kit | 3 | Upgrade to Pro |
| Magnetic button · kit | 3 | Follow cursor |
| Press depth | 3 | Pressed / Idle |
| Loading button · kit | 3 | Saving… |
| Popover form | 3 | Cancel / Save |
| Filter drawer · kit | 3 | Apply |
| Update available | 3 | Reload |
| Permission prompt · kit | 3 | Not now / Allow |
| Session expired · kit | 3 | Sign in |
| Invite collaborators | 3 | Send invites |
| Share dialog | 3 | Copy |
| Inline confirm | 3 | No / Yes |
| Product tour step | 3 | Skip / Next |
| Empty illustration | 3 | Browse blocks |
| Retry card · kit | 3 | Retry |
| Button group · kit | 3 | Day / Week / Month |
| Sticky CTA bar · kit | 3 | Checkout |
| Button · loading | 3 | Save / Saving |
| Commerce card · kit | 3 | Add |
| Member card · kit | 3 | Message |
| Page header + actions | 3 | Share / New |
| Extension popup | 3 | Open gallery |
| Radio · option cards | 3 | Monthly / $19 / month, cancel any time / Yearly / $180 / year — 2 months free |
| Form card · sign in | 3 | BUTTON / Continue |
| Table · team list | 3 | icb |
| Modal · centred | 3 | x / Cancel / Publish |
| Modal · destructive | 3 | x / Keep / Delete |
| Modal · glass | 3 | x / Later / Send invite |
| Toast · upload progress | 3 | Cancel |
| Empty state · boxed | 3 | New component |
| Solid gradient button | 3 | Get started |
| Tinted soft button | 3 | Invite teammate |
| Hairline accent button | 3 | Download pack |
| Animated link button | 3 | Read the changelog |
| Hard-shadow 3D button | 3 | Deploy now |
| Neumorphic button | 3 | Preferences |
| Dashed add button | 3 | Add section |
| Glassmorphic button | 3 | Watch demo |
| Pill CTA with arrow | 3 | Start free trial |
| Circular icon button | 3 | add |
| Bevel / emboss button | 3 | Save draft |
| Ink black button | 3 | Merge PR |
| Diagonal stripe button | 3 | Limited offer |
| Brutalist offset button | 3 | Shop the drop |
| Pulsing glow button | 3 | Generate |
| Button with shortcut | 3 | Search ⌘K |
| Attached button pair | 3 | Monthly / Yearly −20% |
| Button with counter | 3 | Review 12 |
| Double-ring outline | 3 | Enable 2FA |
| Full-width block button | 3 | Pay $49.00 |
| Pagination · compact | 3 | Prev / Next |
| Product tile | 3 | Add |
| Plan card · team | 3 | Choose Team |
| Chat · panel header | 3 | btn icon xs |
| Browser chrome | 3 | Browse gallery |
| Navbar · marketing | 3 | Sign in / Start free |
| Hero · centred | 3 | Join |
| Hero · split | 3 | Get started / Live demo |
| Pricing · three tiers | 3 | Choose |
| CTA band · gradient | 3 | Create account |
| Cookie banner | 3 | Only needed / Accept |
| Newsletter band | 3 | Subscribe |
| Contact section · split | 3 | Send message |
| Dashboard page | 3 | Export |
| Checkout page · card form | 3 | Pay now |
| Product page | 3 | Add to cart |
| Page 404 · gradient | 3 | Home / Browse gallery |
| Search results page | 3 | Search |
| Code diff | 1 | Approve |
| AI composer | 1 | Attach / Sonnet 4.5 ▾ / Concise / Send / Make it shorter / Use my tokens |
| Tab strip | 1 | New tab |
| Product tour | 1 | Skip / Next → |
| Notification center | 1 | Mark all read / All / Mentions / System |
| Signature pad | 1 | Clear / Save |
| Compare slider | 1 | ⇤⇥ |
| Video player | 1 | Pause / Volume / Settings / Fullscreen |
| Waveform player | 1 | −15s / +30s |
| Filter bar | 1 | ＋ Filter / ☰ / ▦ / Reset |
| Usage meter | 1 | Upgrade plan |
| Comment thread | 1 | 👍 3 / Reply / Resolve / Send |
| Share sheet | 1 | Invite / Copy |
| Countdown | 1 | Get reminder |
| Avatar uploader | 1 | Upload photo / Remove |
| Bottom sheet | 1 | Close |
| Button | 1 | Save draft / More actions |
| Split button | 1 | Download ↓ |
| Magnetic button | 1 | Start creating ↗ |
| Quantity stepper | 1 | Decrease |
| Date range | 1 | Clear dates |
| Tabs | 1 | All |
| Pagination | 1 | Previous page |
| Sidebar rail | 1 | Home |
| Bottom navigation | 1 | Home |
| Dropdown menu | 1 | ▣ Duplicate / × Close |
| Toast | 1 | Show toast |
| Tooltip | 1 | ? |
| Drawer | 1 | Open filters ☷ |
| Pricing card | 1 | Monthly |
| Music player | 1 | Previous / Next |
| Food menu | 1 | Decrease |
| Course progress | 1 | Resume course → |
| Sign-in | 1 | Continue → |
| Newsletter | 1 | Subscribe |
| 3D flip | 1 | Flip card |
| Hover reveal | 1 | ✦New releaseVersion 2.0 is ready.Explore what’s new → |
| Pointer spotlight | 1 | ✦SpotlightMove your cursor here |
| Hold to confirm | 1 | Hold to confirm |
| Form validation | 1 | Continue |
| Scroll spy | 1 | Overview / Details / FAQ |
| Sortable list | 1 | ↑ |

## 方法与范围

- 每套设计在独立的 Chromium/Edge 360×240 预览中实际渲染，检查尺寸、文本裁切、图片和脚本异常。
- 逐套测试可见的按钮、ARIA 控件等，最多 8 个不同名称的可见控件；检查点击前后的 DOM 状态。
- 无可见变化不等于不可用。拖拽、键盘操作、悬停、延时操作、真实后端、跨浏览器与完整无障碍仍需专项测试。
- 完整逐项记录（包含修复前后）见 [audit-report.json](audit-report.json)。此报告不代表每套设计都已经人工完成视觉或端到端验收。


## 补充复核：新增高级组件

后续新增 **8 个组件类型、24 套设计**，总量现为 **1015 个组件类型、2742 套设计**。新增组件和样式来源说明见 [ADVANCED.md](ADVANCED.md)。

| 项目 | 结果 |
| --- | ---: |
| 新增设计浏览器渲染 | 24 / 24 |
| 空白预览 | 0 |
| 捕获到脚本异常 | 0 |
| 文字裁切标记 | 0 |
| 图片加载失败标记 | 0 |
| 点击无可见变化 | 1 |

唯一未观察到变化的是票券结账中再次点击已选中的默认票种；另一票种切换和总额更新正常。该结果是幂等选择，不代表控件失效。新设计的点击测试覆盖各预览中最多 8 个不同标签的可见控件；此自动化检查不能代替每个屏幕尺寸的人工视觉评审或真实后端联调。


## 近期新增设计复核（当前目录）

当前目录共 **1015 类、2742 套设计**。原有 2718 套与新增 24 套分别完成了独立浏览器预览检查；静态扫描覆盖全部 2742 套。

| 范围 | 数量 | 空白预览 | 运行异常 | 裁切 / 图片缺失 |
| --- | ---: | ---: | ---: | ---: |
| 原有设计 | 2718 | 0 | 0 | 0 |
| 新增设计 | 24 | 0 | 0 | 0 |
| 合计 | 2742 | 0 | 0 | 0 |

新增的 8 类分别是 Workspace launcher、Plan comparison、Release cockpit、Ticket checkout、Capacity planner、Learning journey、Signal dashboard 和 Thinking orb；每类包含 3 种结构不同的设计。设计方向参考 Magic UI 的动效、Aceternity UI 的光影层次和 shadcn/ui 的实用组合方式，代码为本库独立实现。

旧版全量报告中有 603 套设计的部分点击没有捕获到可见变化，以及 31 套疑似自定义控件待复核。这些数字是自动化检查标记，不代表 603 套失效；常见原因包括重复点击当前选项、只有悬停或键盘反馈、示例按钮不连接业务后端。新加的 24 套已逐个点击可见控件，唯一无变化记录是再次点击已选中的默认票种。

检查范围为桌面 Chromium/Edge 的 360×240 画廊预览、脚本语法、预览内容和可见控件反馈；这不是所有屏幕尺寸的人工目视检查，也不包含真实支付、部署、数据或账户后端。逐设计数据见 [audit-report.json](audit-report.json) 与 [followup-report.json](followup-report.json)。


## 最新全量复核

本轮按当前目录 **1015 类、2742 套设计**复核。全部条目静态扫描无脚本语法错误；桌面 Edge 预览全量检查未发现空白预览、脚本运行错误、文字裁切或图片缺失。此前低于 55% 的 3 个预览已压缩垂直留白，复测比例为 0.56、0.59、0.60。

无操作反馈的静态按钮现在会给出“已选中”或“仅为预览，请接入应用逻辑”的反馈，避免点击后完全无响应。最后一轮浏览器交互复核完成 2738 套；4 套因浏览器批次超时未能复测。剩余无变化标记主要涉及默认已选状态，以及需要接入真实业务的发送、上传、导出等动作。真实后端业务仍须由使用者连接。

逐设计历史记录见 [audit-report.json](audit-report.json)，新增设计明细见 [followup-report.json](followup-report.json)。


## 问题修复复核

已补齐确认缺失的原型交互：提示输入会显示附件和发送预览状态；悬浮操作钮会打开菜单；发布示例可显示草稿保存结果并展开更多操作。三类补丁均通过静态脚本扫描，提示输入和悬浮操作钮的浏览器交互抽查无错误、无残余无反馈标记。

工具栏、筛选标签和页码中反复点击当前已选项或到达末页时，选择状态不变属于预期；报告中的无状态变化提示按此情况阅读。4 个批次未在最后一轮交互复测中完成，涉及 3 个没有按钮的图标格变体和 1 个按钮变体；该按钮变体已补上草稿保存与更多操作逻辑。
