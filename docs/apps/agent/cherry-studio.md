# Cherry Studio 接入教程

Cherry Studio 支持添加自定义 OpenAI 兼容服务。

## 动态步骤演示

<div class="agent-step-timeline">
  <article class="agent-step-card" data-agent-step>
    <div class="agent-step-number">01</div>
    <div class="agent-step-copy">
      <h3>打开模型服务</h3>
      <p>进入设置中的模型服务管理页面。</p>
    </div>
    <figure class="agent-step-media">
      <img loading="lazy" src="/assets/agent-integrations/cherry-studio-step-1.png" alt="Cherry Studio 第 1 步配置截图">
      <figcaption>Cherry Studio · 第 1 步</figcaption>
    </figure>
  </article>
  <article class="agent-step-card" data-agent-step>
    <div class="agent-step-number">02</div>
    <div class="agent-step-copy">
      <h3>添加 OpenAI 兼容服务</h3>
      <p>填写提供商名称、Base URL、API Key 和模型 ID。</p>
    </div>
    <figure class="agent-step-media">
      <img loading="lazy" src="/assets/agent-integrations/cherry-studio-step-2.png" alt="Cherry Studio 第 2 步配置截图">
      <figcaption>Cherry Studio · 第 2 步</figcaption>
    </figure>
  </article>
  <article class="agent-step-card" data-agent-step>
    <div class="agent-step-number">03</div>
    <div class="agent-step-copy">
      <h3>测试并启用</h3>
      <p>执行连接测试，将 agnes-2.0-flash 设为可用模型。</p>
    </div>
    <figure class="agent-step-media">
      <img loading="lazy" src="/assets/agent-integrations/cherry-studio-step-3.png" alt="Cherry Studio 第 3 步配置截图">
      <figcaption>Cherry Studio · 第 3 步</figcaption>
    </figure>
  </article>
</div>

## 添加提供商

1. 打开 **设置 → 模型服务**。
2. 点击 **添加提供商**，选择 OpenAI 或 OpenAI 兼容类型。
3. 填写配置：

    | 配置项 | 值 |
    | --- | --- |
    | Provider Name | `Agnes` |
    | API Base URL | `https://apihub.agnes-ai.com/v1` |
    | API Key | `YOUR_API_KEY` |
    | Model ID | `agnes-2.0-flash` |

4. 保存配置并启用 `agnes-2.0-flash`。

## 检查连接

使用 Cherry Studio 的连接测试功能，或新建会话发送一条消息。测试成功后即可将该模型设为默认模型。

## 常见问题

- API Key 只填写密钥本身，不要重复添加 `Bearer`。
- 自动获取模型失败时，可以手动添加 `agnes-2.0-flash`。
- 确认 Base URL 末尾为 `/v1`。
