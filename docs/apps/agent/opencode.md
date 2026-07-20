# OpenCode 接入教程

OpenCode CLI 可以通过 `@ai-sdk/openai-compatible` 添加自定义提供商。

## 动态步骤演示

<div class="agent-step-timeline">
  <article class="agent-step-card" data-agent-step>
    <div class="agent-step-number">01</div>
    <div class="agent-step-copy">
      <h3>添加 Provider</h3>
      <p>在配置文件的 provider 中新增 agnes。</p>
    </div>
    <figure class="agent-step-media">
      <img loading="lazy" src="/assets/agent-integrations/opencode-step-1.png" alt="OpenCode 第 1 步配置截图">
      <figcaption>OpenCode · 第 1 步</figcaption>
    </figure>
  </article>
  <article class="agent-step-card" data-agent-step>
    <div class="agent-step-number">02</div>
    <div class="agent-step-copy">
      <h3>设置环境变量</h3>
      <p>通过 AGNES_API_KEY 保存密钥，避免写入仓库。</p>
    </div>
    <figure class="agent-step-media">
      <img loading="lazy" src="/assets/agent-integrations/opencode-step-2.png" alt="OpenCode 第 2 步配置截图">
      <figcaption>OpenCode · 第 2 步</figcaption>
    </figure>
  </article>
  <article class="agent-step-card" data-agent-step>
    <div class="agent-step-number">03</div>
    <div class="agent-step-copy">
      <h3>选择模型验证</h3>
      <p>启动 OpenCode，使用 /models 选择 agnes-2.0-flash。</p>
    </div>
    <figure class="agent-step-media">
      <img loading="lazy" src="/assets/agent-integrations/opencode-step-3.png" alt="OpenCode 第 3 步配置截图">
      <figcaption>OpenCode · 第 3 步</figcaption>
    </figure>
  </article>
</div>

## CLI 配置

在 OpenCode 配置文件中合并以下内容：

```json
{
  "$schema": "https://opencode.ai/config.json",
  "model": "agnes/agnes-2.0-flash",
  "provider": {
    "agnes": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "Agnes",
      "options": {
        "baseURL": "https://apihub.agnes-ai.com/v1",
        "apiKey": "{env:AGNES_API_KEY}"
      },
      "models": {
        "agnes-2.0-flash": {
          "name": "Agnes 2.0 Flash"
        }
      }
    }
  }
}
```

不要覆盖已有的其他提供商，只需合并 `agnes` 配置。

## 设置 API Key

当前终端会话：

```bash
export AGNES_API_KEY="YOUR_API_KEY"
```

长期使用时，将环境变量写入 `~/.zshrc` 或 `~/.bashrc`，并确保配置文件不会提交到代码仓库。

## 验证

启动 OpenCode 后输入：

```text
/models
```

选择 `Agnes / agnes-2.0-flash` 并发送测试消息。

## Desktop 配置

OpenCode Desktop 用户可以添加自定义提供商：Provider ID 填写 `agnes`，Base URL、API Key 和模型 ID 使用本页统一参数。
