---
title: StoneAI 中转站使用指南
layout: page
permalink: /
---

# StoneAI 中转站使用指南

欢迎使用 StoneAI。本文档是一套面向新手的 AI 中转站教程，适合直接发布到静态网站。

StoneAI 官网地址：

```text
https://www.stoneai.fun
```

如果你是第一次使用，不需要先理解复杂概念。推荐优先使用 **CC Switch 一键配置**：

1. 注册并登录 StoneAI。
2. 创建一个 API Key。
3. 在 API 密钥右侧选择「CC 切换」。
4. 选择客户端和模型。
5. 发一条测试消息。

## 文档目录

| 页面 | 适合人群 |
|---|---|
| [快速开始](/docs/quick-start.html) | 第一次使用 StoneAI 的用户 |
| [CC Switch 一键配置教程](/docs/cc-switch.html) | 推荐给所有新手用户的首选配置方式 |
| [Claude Code 教程](/docs/claude-code.html) | 想在命令行里使用 Claude Code 的用户 |
| [VS Code Claude Code 教程](/docs/vscode-claude-code.html) | 想在 VS Code 中使用 Claude Code 的用户 |
| [Codex CLI 教程](/docs/codex.html) | 想使用 OpenAI Codex CLI 的用户 |
| [Cherry Studio 教程](/docs/cherry-studio.html) | 想用图形界面聊天软件的用户 |
| [OpenClaw 教程](/docs/openclaw.html) | 想配置 OpenClaw 的用户 |
| [API 测试教程](/docs/api-test.html) | 想先确认 API Key 是否可用的用户 |
| [常见问题](/docs/faq.html) | 遇到报错时查看 |

## StoneAI 基础信息

| 项目 | 内容 |
|---|---|
| 官网 | `https://www.stoneai.fun` |
| API 基础地址 | `https://www.stoneai.fun` |
| OpenAI 兼容地址 | `https://www.stoneai.fun/v1` |
| 鉴权方式 | `Authorization: Bearer 你的 API Key` |

## 新手先看

如果你不知道自己应该打开哪一篇：

- 第一次配置：先看 [CC Switch 一键配置教程](/docs/cc-switch.html)。
- 使用 Claude Code：看 [Claude Code 教程](/docs/claude-code.html)。
- 使用 VS Code：看 [VS Code Claude Code 教程](/docs/vscode-claude-code.html)。
- 使用 Codex CLI：看 [Codex CLI 教程](/docs/codex.html)。
- 使用 Cherry Studio：看 [Cherry Studio 教程](/docs/cherry-studio.html)。
- 不知道 API Key 是否能用：看 [API 测试教程](/docs/api-test.html)。

## 重要提醒

- API Key 相当于账号密码，请不要发给别人。
- 不要把 API Key 放在公开网站、公开仓库或截图里。
- 每个软件建议创建一个单独的 API Key，后续排查问题更方便。
- 如果遇到报错，先确认 Base URL 和 API Key 是否填写正确。
