---
title: 快速开始
description: 从创建 API Key 到选择客户端，完成你的第一次 StoneAI 调用。
layout: page
permalink: /docs/quick-start.html
---

第一次接入 StoneAI，推荐先用 **[CC Switch 一键配置](/docs/cc-switch.html)**：在网页中选择客户端和模型，再把配置导入本机，减少手动填写地址和密钥的步骤。

整个流程是：**登录 StoneAI → 创建 API Key → 配置客户端 → 发送第一条消息**。

> CC Switch 是配置管理工具。使用 Claude Code、Codex 或 Gemini 前，仍需安装对应客户端；如果你只想打开软件聊天，可以选择 [Cherry Studio](/docs/cherry-studio.html)。

## 1. 登录并创建 API Key

打开 [StoneAI 官网](https://www.stoneai.fun)，注册或登录后进入「API 密钥」页面。

1. 点击「创建 API 密钥」。
2. 填写便于辨认的名称，例如 `claude-code` 或 `codex-cli`。
3. 核对分组、可用额度、到期时间，以及是否设置了模型限制，再保存。
4. 在密钥所在行打开右侧操作菜单。手动配置时选择「复制密钥」；一键配置时选择「CC Switch」。

API Key 是客户端调用 StoneAI 的凭据，与网站登录密码不同。**客户端的 API Key 输入框只填完整密钥，不加 `Bearer`。** 不要复制列表里隐藏后的星号，也不要把「复制连接信息」的整段内容当成 API Key。

> 密钥可以用于消耗你的账户额度。不要把它发到群聊、截图或公开仓库；若已泄露，请停用旧密钥并创建新密钥。

## 2. 首选 CC Switch 导入

安装 CC Switch 后，在「API 密钥」的操作菜单选择「CC Switch」，按顺序选择应用、名称和主模型，点击「打开 CC Switch」，在本机确认导入并启用。

详细步骤见 **[CC Switch 一键配置教程](/docs/cc-switch.html)**。

模型名称以 StoneAI 控制台和当前密钥的使用权限为准。模型出现在选择列表中，不代表每种接口和客户端都支持它。

## 3. 手动配置时，先分清三个字段

| 字段 | 作用 | 从哪里获取 |
|---|---|---|
| API Key | 用来识别你的调用凭据 | StoneAI「API 密钥」页面 |
| Base URL / API 地址 | 客户端发送请求的入口 | 按下面的客户端地址表填写 |
| Model / 模型 ID | 指定调用哪个模型 | 复制控制台中的完整模型名称 |

| 客户端 | 本站教程使用的 Base URL |
|---|---|
| Claude Code、VS Code Claude Code | `https://www.stoneai.fun` |
| Codex CLI | `https://www.stoneai.fun/v1` |
| Cherry Studio（OpenAI 兼容类型） | `https://www.stoneai.fun/v1` |
| Cherry Studio（Anthropic 类型） | `https://www.stoneai.fun` |
| OpenClaw（本文的 OpenAI 兼容配置） | `https://www.stoneai.fun/v1` |

Base URL 不是完整接口路径。不要在客户端地址栏额外拼上 `/chat/completions`、`/responses` 或 `/messages`。客户端会按协议补全路径；若版本会自动添加 `/v1`，也要避免出现重复的 `/v1/v1`。

## 4. 按使用场景继续

| 你想做什么 | 下一步 |
|---|---|
| 管理 Claude Code / Codex / Gemini 的本机配置 | [CC Switch 一键配置](/docs/cc-switch.html) |
| 在终端中用 Claude Code 处理项目 | [Claude Code 教程](/docs/claude-code.html) |
| 在 VS Code 的聊天面板中使用 Claude Code | [VS Code Claude Code 教程](/docs/vscode-claude-code.html) |
| 在终端中使用 Codex | [Codex CLI 教程](/docs/codex.html) |
| 使用图形界面聊天 | [Cherry Studio 教程](/docs/cherry-studio.html) |
| 为 OpenClaw 添加模型服务 | [OpenClaw 教程](/docs/openclaw.html) |

## 5. 确认首次调用

配置完成后，在客户端发送一句「你好，请简短回复」。收到正常文本回复，说明这次调用成功；你也可以在 StoneAI 控制台核对对应调用记录。

测试属于真实模型调用，按账户当前规则计费。如果报错，先按 [常见问题](/docs/faq.html) 检查密钥、地址和模型，再用 [API 测试教程](/docs/api-test.html) 定位具体接口。
