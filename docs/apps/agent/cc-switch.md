# CC Switch 接入教程

CC Switch 可以集中管理 Claude、Codex 和 Gemini 客户端的提供商配置。控制台支持通过系统协议链接一键导入。

## 动态步骤演示

<div class="agent-step-timeline">
  <article class="agent-step-card" data-agent-step>
    <div class="agent-step-number">01</div>
    <div class="agent-step-copy">
      <h3>从令牌页打开导入</h3>
      <p>在 API 令牌操作菜单中选择 CC Switch。</p>
    </div>
    <figure class="agent-step-media">
      <img loading="lazy" src="/assets/agent-integrations/cc-switch-step-1.png" alt="CC Switch 第 1 步配置截图">
      <figcaption>CC Switch · 第 1 步</figcaption>
    </figure>
  </article>
  <article class="agent-step-card" data-agent-step>
    <div class="agent-step-number">02</div>
    <div class="agent-step-copy">
      <h3>选择客户端与模型</h3>
      <p>选择 Claude、Codex 或 Gemini，并指定主模型。</p>
    </div>
    <figure class="agent-step-media">
      <img loading="lazy" src="/assets/agent-integrations/cc-switch-step-2.png" alt="CC Switch 第 2 步配置截图">
      <figcaption>CC Switch · 第 2 步</figcaption>
    </figure>
  </article>
  <article class="agent-step-card" data-agent-step>
    <div class="agent-step-number">03</div>
    <div class="agent-step-copy">
      <h3>确认导入并启用</h3>
      <p>打开 CC Switch 完成导入，启用提供商后重启客户端。</p>
    </div>
    <figure class="agent-step-media">
      <img loading="lazy" src="/assets/agent-integrations/cc-switch-step-3.png" alt="CC Switch 第 3 步配置截图">
      <figcaption>CC Switch · 第 3 步</figcaption>
    </figure>
  </article>
</div>

## 一键导入

1. 安装并启动 CC Switch。
2. 登录控制台，进入 **API 令牌** 页面。
3. 找到需要使用的令牌，打开行操作菜单。
4. 选择 **CC Switch**。
5. 选择目标应用：
    - `Claude`
    - `Codex`
    - `Gemini`
6. 选择主模型 `agnes-2.0-flash`。Claude 还可以分别设置 Haiku、Sonnet 和 Opus 映射。
7. 点击 **打开 CC Switch** 并确认导入。

## 手动配置

如果浏览器无法打开 `ccswitch://` 链接，可以手动新增提供商：

| 配置项 | 值 |
| --- | --- |
| Name | `Agnes` |
| Endpoint / Base URL | `https://apihub.agnes-ai.com/v1` |
| API Key | `YOUR_API_KEY` |
| Primary Model | `agnes-2.0-flash` |

!!! note
    不同应用的 Endpoint 规则可能不同。一键导入会按目标应用自动生成地址，建议优先使用一键导入。

## 验证

在 CC Switch 中启用新提供商，重新打开目标客户端并发送测试消息。

## 常见问题

- **浏览器没有反应**：确认 CC Switch 正在运行，并已注册系统协议。
- **配置导入但未生效**：在 CC Switch 中将新提供商切换为启用状态，然后重启目标客户端。
- **认证失败**：重新导入令牌，确认 API Key 未被禁用或删除。
