# Agent 应用接入教程

本组教程介绍如何将常见 Agent、CLI 和桌面客户端连接到 OpenAI 兼容接口。

## 统一接入参数

| 配置项 | 填写内容 |
| --- | --- |
| API Base URL | `https://apihub.agnes-ai.com/v1` |
| API Key | 在控制台创建的 API Key |
| 推荐模型 | `agnes-2.0-flash` |
| 接口协议 | OpenAI Chat Completions |

!!! warning "保护 API Key"
    教程中的 `YOUR_API_KEY` 只是占位符。不要把真实 API Key 放进截图、聊天记录、代码仓库或公开配置文件。

## 选择你的应用

<div class="grid cards" markdown>

-   :material-robot-outline:{ .lg .middle } **OpenClaw**

    本地 Agent 的自定义模型提供商配置。

    [:octicons-arrow-right-24: 查看教程](openclaw.md)

-   :material-console:{ .lg .middle } **HermesAgents**

    使用命令行写入提供商、接口地址、密钥和默认模型。

    [:octicons-arrow-right-24: 查看教程](hermes-agents.md)

-   :simple-claude:{ .lg .middle } **Claude CLI**

    通过兼容路由或 CC Switch 接入 Claude 命令行客户端。

    [:octicons-arrow-right-24: 查看教程](claude-cli.md)

-   :simple-claude:{ .lg .middle } **Claude Desktop**

    在桌面客户端中添加 OpenAI 兼容提供商。

    [:octicons-arrow-right-24: 查看教程](claude-desktop.md)

-   :material-briefcase-outline:{ .lg .middle } **WorkBuddy**

    在模型设置中添加自定义接口和模型。

    [:octicons-arrow-right-24: 查看教程](workbuddy.md)

-   :material-fruit-cherries:{ .lg .middle } **Cherry Studio**

    添加自定义 OpenAI 提供商并验证模型连接。

    [:octicons-arrow-right-24: 查看教程](cherry-studio.md)

-   :material-code-braces:{ .lg .middle } **OpenCode**

    配置 CLI JSON、环境变量以及 Desktop 自定义提供商。

    [:octicons-arrow-right-24: 查看教程](opencode.md)

-   :material-code-block-tags:{ .lg .middle } **Codex++**

    在管理工具中添加 API Only 提供商。

    [:octicons-arrow-right-24: 查看教程](codex-plus-plus.md)

-   :material-swap-horizontal:{ .lg .middle } **CC Switch**

    从 API 令牌页面一键导入 Claude、Codex 或 Gemini 配置。

    [:octicons-arrow-right-24: 查看教程](cc-switch.md)

</div>

## 接口连通性测试

配置客户端前，可以先确认接口能够访问：

```bash
curl https://apihub.agnes-ai.com/v1/models \
  -H "Authorization: Bearer YOUR_API_KEY"
```

请求成功时会返回当前 API Key 可访问的模型列表。返回 `401` 时，请重新复制 API Key，并确认没有多余空格。
