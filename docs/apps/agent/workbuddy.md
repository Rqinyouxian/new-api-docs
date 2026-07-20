# WorkBuddy 接入教程

WorkBuddy 支持在模型设置中添加自定义 OpenAI 兼容接口。

## 动态步骤演示

<div class="agent-step-timeline">
  <article class="agent-step-card" data-agent-step>
    <div class="agent-step-number">01</div>
    <div class="agent-step-copy">
      <h3>进入模型设置</h3>
      <p>打开 WorkBuddy 的模型或提供商管理页面。</p>
    </div>
    <figure class="agent-step-media">
      <img loading="lazy" src="/assets/agent-integrations/workbuddy-step-1.png" alt="WorkBuddy 第 1 步配置截图">
      <figcaption>WorkBuddy · 第 1 步</figcaption>
    </figure>
  </article>
  <article class="agent-step-card" data-agent-step>
    <div class="agent-step-number">02</div>
    <div class="agent-step-copy">
      <h3>添加 Custom 提供商</h3>
      <p>选择 Other 或 Custom，并填写统一接口参数。</p>
    </div>
    <figure class="agent-step-media">
      <img loading="lazy" src="/assets/agent-integrations/workbuddy-step-2.png" alt="WorkBuddy 第 2 步配置截图">
      <figcaption>WorkBuddy · 第 2 步</figcaption>
    </figure>
  </article>
  <article class="agent-step-card" data-agent-step>
    <div class="agent-step-number">03</div>
    <div class="agent-step-copy">
      <h3>设为当前模型</h3>
      <p>选择 agnes-2.0-flash，创建会话验证响应。</p>
    </div>
    <figure class="agent-step-media">
      <img loading="lazy" src="/assets/agent-integrations/workbuddy-step-3.png" alt="WorkBuddy 第 3 步配置截图">
      <figcaption>WorkBuddy · 第 3 步</figcaption>
    </figure>
  </article>
</div>

## 配置步骤

1. 打开 WorkBuddy 设置并进入模型或提供商管理。
2. 提供商类型选择 `Other` 或 `Custom`。
3. 填写以下参数：

    | 配置项 | 值 |
    | --- | --- |
    | Provider Name | `Agnes` |
    | API Base URL | `https://apihub.agnes-ai.com/v1` |
    | API Key | `YOUR_API_KEY` |
    | Model | `agnes-2.0-flash` |

4. 保存后将 `agnes-2.0-flash` 设为当前模型。

## 验证

新建会话并发送：

```text
你好，请简要介绍一下你自己。
```

能够正常响应即表示配置成功。

## 常见问题

- 不要把 Base URL 填成完整的 `/chat/completions` 地址。
- 如果模型列表为空，可以尝试手动输入模型 ID。
- WorkBuddy 版本不同，`Other`、`Custom` 等入口名称可能略有差异。
