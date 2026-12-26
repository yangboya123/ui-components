# 生产接入指南

## 直接复制 HTML / CSS / JS

从 [精选组件](https://yangboya123.github.io/ui-components/?collection=showcase) 选择具体设计，复制当前源码或完整 HTML 文档。精选设计包含作用域 CSS、局部状态和原生控件。详情中的复制链接保留实际来源、设计版本和配色。

新版精选的业务事件使用 **ui-components:action**，事件可冒泡。将监听器加在实际组件根元素或其容器上：

```js
const panel = document.querySelector('[data-refined="Device sessions"]');
panel?.addEventListener("ui-components:action", async (event) => {
  const { action, id } = event.detail;
  if (action !== "revoke") return;
  // 在这里对接你的会话 API；组件中的撤销只是本地演示。
  console.log("Requested revoke", id);
});
```

| 精选组件 | 主要事件及数据 |
| --- | --- |
| Streaming reply | generate, pause, resume, complete, sources (open) |
| Diff viewer | accept, reject, undo (file) |
| Log viewer | filter (query, level, count) |
| Canvas comment pins | select, resolve, reopen (id) |
| Gantt timeline | select (task), status (task, complete) |
| Device sessions | revoke (id), cancel |
| Suggestion review | accept, reject (index), undo |
| Responsive preview bar | resize (width, height) |
| Slash command editor | insert (block, value) |
| Plan compare | billing (period), select (plan, period) |

事件 detail 始终包含 component、action；其余字段依据表格。不要把这些本地演示事件直接当作服务器成功响应。生产环境应等待 API 的实际结果，再更新真实状态；失败时显示错误并允许重试。对删除、付款、会话撤销等操作，在服务端验证权限。若网站启用 CSP，应将内联样式与脚本移至受信任资源或使用项目自己的 nonce 策略。不要把用户输入拼接进 HTML。

## React + Tailwind

使用 [62 个安装式组件](https://yangboya123.github.io/ui-components/library.html)，按类型声明传入数据和回调。完整组合例见 [examples](../examples/README.md)。不要复制预览容器的外层页面；选择真正需要的组件文件。

## 验收

在真实项目验证键盘操作、移动设备、禁用与错误状态、深色主题、实际授权和 CSP；本仓库的本地预览验收不能代替业务集成测试。
