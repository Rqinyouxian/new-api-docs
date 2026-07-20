# Claude Desktop 接入教程

Claude Desktop 可以通过兼容路由工具添加自定义 OpenAI Chat Completions 提供商。

## 动态步骤演示

<div class="agent-step-timeline">
  <article class="agent-step-card" data-agent-step>
    <div class="agent-step-number">01</div>
    <div class="agent-step-copy">
      <h3>选择桌面客户端</h3>
      <p>在路由管理工具中选择 Claude Desktop。</p>
    </div>
    <figure class="agent-step-media">
      <img loading="lazy" src="/assets/agent-integrations/claude-desktop-step-1.png" alt="Claude Desktop 第 1 步配置截图">
      <figcaption>Claude Desktop · 第 1 步</figcaption>
    </figure>
  </article>
  <article class="agent-step-card" data-agent-step>
    <div class="agent-step-number">02</div>
    <div class="agent-step-copy">
      <h3>添加兼容提供商</h3>
      <p>填写 Base URL、API Key 和三个 Claude 模型映射。</p>
    </div>
    <figure class="agent-step-media">
      <img loading="lazy" src="/assets/agent-integrations/claude-desktop-step-2.png" alt="Claude Desktop 第 2 步配置截图">
      <figcaption>Claude Desktop · 第 2 步</figcaption>
    </figure>
  </article>
  <article class="agent-step-card" data-agent-step>
    <div class="agent-step-number">03</div>
    <div class="agent-step-copy">
      <h3>保存并重启</h3>
      <p>启用提供商并完全重启 Claude Desktop。</p>
    </div>
    <figure class="agent-step-media">
      <img loading="lazy" src="/assets/agent-integrations/claude-desktop-step-3.png" alt="Claude Desktop 第 3 步配置截图">
      <figcaption>Claude Desktop · 第 3 步</figcaption>
    </figure>
  </article>
</div>

## 配置步骤

1. 打开 CC Switch 或当前使用的 Claude Desktop 路由管理工具。
2. 选择 `Claude Desktop`。
3. 添加自定义提供商，协议选择 `OpenAI Chat Completions`。
4. 填写配置：

    | 配置项 | 值 |
    | --- | --- |
    | Provider | `Agnes` |
    | API Base URL | `https://apihub.agnes-ai.com/v1` |
    | API Key | `YOUR_API_KEY` |
    | Sonnet / Opus / Haiku | `agnes-2.0-flash` |

5. 保存并启用该提供商。
6. 完全退出 Claude Desktop 后重新打开。

## 验证

创建新会话并发送测试消息。能够收到响应时，说明桌面客户端已经通过自定义接口访问模型。

## 常见问题

- 修改配置后必须重新启动桌面客户端。
- 如果提示模型不支持，请确认三个 Claude 模型映射均已填写。
- 如果认证失败，请检查 API Key 是否包含多余空格或重复的 `Bearer`。
