# Claude CLI 接入教程

推荐使用 CC Switch 管理 Claude CLI 的自定义提供商和模型映射，避免手动修改多份配置文件。

## 动态步骤演示

<div class="agent-step-timeline">
  <article class="agent-step-card" data-agent-step>
    <div class="agent-step-number">01</div>
    <div class="agent-step-copy">
      <h3>选择 Claude 应用</h3>
      <p>在 CC Switch 中创建或导入 Claude 提供商。</p>
    </div>
    <figure class="agent-step-media">
      <img loading="lazy" src="/assets/agent-integrations/claude-cli-step-1.png" alt="Claude CLI 第 1 步配置截图">
      <figcaption>Claude CLI · 第 1 步</figcaption>
    </figure>
  </article>
  <article class="agent-step-card" data-agent-step>
    <div class="agent-step-number">02</div>
    <div class="agent-step-copy">
      <h3>完成模型映射</h3>
      <p>将 Sonnet、Opus 和 Haiku 映射到 agnes-2.0-flash。</p>
    </div>
    <figure class="agent-step-media">
      <img loading="lazy" src="/assets/agent-integrations/claude-cli-step-2.png" alt="Claude CLI 第 2 步配置截图">
      <figcaption>Claude CLI · 第 2 步</figcaption>
    </figure>
  </article>
  <article class="agent-step-card" data-agent-step>
    <div class="agent-step-number">03</div>
    <div class="agent-step-copy">
      <h3>启用并重启</h3>
      <p>切换到新提供商，重新启动 Claude CLI 后发送测试消息。</p>
    </div>
    <figure class="agent-step-media">
      <img loading="lazy" src="/assets/agent-integrations/claude-cli-step-3.png" alt="Claude CLI 第 3 步配置截图">
      <figcaption>Claude CLI · 第 3 步</figcaption>
    </figure>
  </article>
</div>

## 推荐方式：通过 CC Switch

1. 安装并打开 CC Switch。
2. 新建 Claude 提供商，协议选择 `OpenAI Chat Completions`。
3. 填写以下内容：

    | 配置项 | 值 |
    | --- | --- |
    | Provider Name | `Agnes` |
    | API Base URL | `https://apihub.agnes-ai.com/v1` |
    | API Key | `YOUR_API_KEY` |
    | Sonnet Model | `agnes-2.0-flash` |
    | Opus Model | `agnes-2.0-flash` |
    | Haiku Model | `agnes-2.0-flash` |

4. 将该提供商设为当前 Claude 配置。
5. 重新打开 Claude CLI，发送测试消息。

## 从控制台一键导入

如果 API 令牌页面提供 **CC Switch** 操作，可以直接选择 `Claude`、模型映射和提供商名称，然后点击 **打开 CC Switch**。浏览器会调用 `ccswitch://` 协议完成导入。

!!! note
    一键导入会自动处理接口地址格式。手动配置时，请根据 CC Switch 当前版本的字段说明填写 Base URL。

## 常见问题

- 导入按钮无反应时，确认操作系统已注册 `ccswitch://` 协议。
- 修改提供商后应重新启动 Claude CLI。
- 模型映射留空可能导致 Claude CLI 仍然请求默认模型。
