# HermesAgents 接入教程

HermesAgents 可以通过命令行配置自定义模型提供商。

## 动态步骤演示

<div class="agent-step-timeline">
  <article class="agent-step-card" data-agent-step>
    <div class="agent-step-number">01</div>
    <div class="agent-step-copy">
      <h3>选择自定义提供商</h3>
      <p>将 model.provider 设置为 custom。</p>
    </div>
    <figure class="agent-step-media">
      <img loading="lazy" src="/assets/agent-integrations/hermes-agents-step-1.png" alt="HermesAgents 第 1 步配置截图">
      <figcaption>HermesAgents · 第 1 步</figcaption>
    </figure>
  </article>
  <article class="agent-step-card" data-agent-step>
    <div class="agent-step-number">02</div>
    <div class="agent-step-copy">
      <h3>写入接口与密钥</h3>
      <p>配置 Base URL 和 API Key，不要重复添加 Bearer。</p>
    </div>
    <figure class="agent-step-media">
      <img loading="lazy" src="/assets/agent-integrations/hermes-agents-step-2.png" alt="HermesAgents 第 2 步配置截图">
      <figcaption>HermesAgents · 第 2 步</figcaption>
    </figure>
  </article>
  <article class="agent-step-card" data-agent-step>
    <div class="agent-step-number">03</div>
    <div class="agent-step-copy">
      <h3>设置默认模型</h3>
      <p>将默认模型设为 agnes-2.0-flash，然后启动任务验证。</p>
    </div>
    <figure class="agent-step-media">
      <img loading="lazy" src="/assets/agent-integrations/hermes-agents-step-3.png" alt="HermesAgents 第 3 步配置截图">
      <figcaption>HermesAgents · 第 3 步</figcaption>
    </figure>
  </article>
</div>

## 写入配置

在终端依次运行：

```bash
hermes config set model.provider custom
hermes config set model.base_url https://apihub.agnes-ai.com/v1
hermes config set model.api_key YOUR_API_KEY
hermes config set model.default agnes-2.0-flash
```

配置命令的格式为：

```text
hermes config set <配置键> <配置值>
```

## 验证

启动 HermesAgents 测试会话或执行一个 Agent 任务。请求能够返回内容时，说明配置已经生效。

## 常见问题

- `set` 必须位于配置键之前。
- API Key 通常不需要添加 `Bearer` 前缀。
- Base URL 通常填写到 `/v1`，不需要追加具体接口路径。
- 如果版本不识别某个配置键，请先运行 `hermes config --help` 核对当前版本支持的名称。
