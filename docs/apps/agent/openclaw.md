# OpenClaw 接入教程

OpenClaw 支持添加自定义 OpenAI 兼容提供商。配置后，Agent 任务会通过指定网关调用模型。

## 动态步骤演示

<div class="agent-step-timeline">
  <article class="agent-step-card" data-agent-step>
    <div class="agent-step-number">01</div>
    <div class="agent-step-copy">
      <h3>打开配置界面</h3>
      <p>运行 openclaw config，进入本地模型配置流程。</p>
    </div>
    <figure class="agent-step-media">
      <img loading="lazy" src="/assets/agent-integrations/openclaw-step-1.png" alt="OpenClaw 第 1 步配置截图">
      <figcaption>OpenClaw · 第 1 步</figcaption>
    </figure>
  </article>
  <article class="agent-step-card" data-agent-step>
    <div class="agent-step-number">02</div>
    <div class="agent-step-copy">
      <h3>填写自定义提供商</h3>
      <p>选择 Local、Model 和 Custom Provider，并填写统一接口参数。</p>
    </div>
    <figure class="agent-step-media">
      <img loading="lazy" src="/assets/agent-integrations/openclaw-step-2.png" alt="OpenClaw 第 2 步配置截图">
      <figcaption>OpenClaw · 第 2 步</figcaption>
    </figure>
  </article>
  <article class="agent-step-card" data-agent-step>
    <div class="agent-step-number">03</div>
    <div class="agent-step-copy">
      <h3>保存并验证</h3>
      <p>保存配置后启动测试会话，确认模型能够正常响应。</p>
    </div>
    <figure class="agent-step-media">
      <img loading="lazy" src="/assets/agent-integrations/openclaw-step-3.png" alt="OpenClaw 第 3 步配置截图">
      <figcaption>OpenClaw · 第 3 步</figcaption>
    </figure>
  </article>
</div>

## 前置条件

- 已安装 OpenClaw。
- 已在控制台创建 API Key。
- 当前网络可以访问 `https://apihub.agnes-ai.com`。

## 配置步骤

1. 打开终端并进入配置界面：

    ```bash
    openclaw config
    ```

2. 依次选择 `Local`、`Model`、`Custom Provider`。
3. 按下表填写配置：

    | 配置项 | 值 |
    | --- | --- |
    | Provider | `Custom Provider` |
    | API Base URL | `https://apihub.agnes-ai.com/v1` |
    | API Key | `YOUR_API_KEY` |
    | Model | `agnes-2.0-flash` |

4. 保存配置并启动一个测试会话。

!!! tip
    Base URL 填写到 `/v1` 即可，不要追加 `/chat/completions`，除非当前 OpenClaw 版本明确要求完整端点。

## 验证

发送一个简单任务。如果能够正常返回模型响应，说明配置成功。

## 常见问题

- **认证失败**：重新复制 API Key，不要手动添加重复的 `Bearer`。
- **模型不存在**：确认模型 ID 为 `agnes-2.0-flash`，并检查 API Key 的模型权限。
- **无法连接**：检查代理、防火墙和 Base URL，确保地址以 `/v1` 结尾。
