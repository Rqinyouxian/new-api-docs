# Codex++ 接入教程

Codex++ 管理工具支持添加 API Only 提供商，并通过 OpenAI Chat Completions 协议调用模型。

## 动态步骤演示

<div class="agent-step-timeline">
  <article class="agent-step-card" data-agent-step>
    <div class="agent-step-number">01</div>
    <div class="agent-step-copy">
      <h3>打开提供商管理</h3>
      <p>进入 Provider Configuration 并点击 Add Provider。</p>
    </div>
    <figure class="agent-step-media">
      <img loading="lazy" src="/assets/agent-integrations/codex-plus-plus-step-1.png" alt="Codex++ 第 1 步配置截图">
      <figcaption>Codex++ · 第 1 步</figcaption>
    </figure>
  </article>
  <article class="agent-step-card" data-agent-step>
    <div class="agent-step-number">02</div>
    <div class="agent-step-copy">
      <h3>填写 API Only 配置</h3>
      <p>选择 Chat Completions，填写接口、密钥和测试模型。</p>
    </div>
    <figure class="agent-step-media">
      <img loading="lazy" src="/assets/agent-integrations/codex-plus-plus-step-2.png" alt="Codex++ 第 2 步配置截图">
      <figcaption>Codex++ · 第 2 步</figcaption>
    </figure>
  </article>
  <article class="agent-step-card" data-agent-step>
    <div class="agent-step-number">03</div>
    <div class="agent-step-copy">
      <h3>启用并启动</h3>
      <p>切换到 Agnes 提供商，然后启动或重启 Codex++。</p>
    </div>
    <figure class="agent-step-media">
      <img loading="lazy" src="/assets/agent-integrations/codex-plus-plus-step-3.png" alt="Codex++ 第 3 步配置截图">
      <figcaption>Codex++ · 第 3 步</figcaption>
    </figure>
  </article>
</div>

## 添加提供商

1. 打开 **Codex++ Management Tool**。
2. 进入 **Provider Configuration**。
3. 点击 **Add Provider**。
4. 填写以下参数：

    | 配置项 | 值 |
    | --- | --- |
    | Name | `Agnes` |
    | Access Mode | `API Only` |
    | Test Model | `agnes-2.0-flash` |
    | Base URL | `https://apihub.agnes-ai.com/v1` |
    | Key | `YOUR_API_KEY` |
    | Upstream Protocol | `Chat Completions` |

5. 保存并将 Agnes 设为当前提供商。
6. 返回 Overview，启动或重启 Codex++。

## macOS 提示应用损坏

只在确认安装包来自可信发布页后，才执行：

```bash
sudo xattr -rd com.apple.quarantine "/Applications/Codex++.app"
sudo xattr -rd com.apple.quarantine "/Applications/Codex++ 管理工具.app"
```

## 验证

新建会话并发送测试消息。能够正常回复时，说明提供商配置成功。
