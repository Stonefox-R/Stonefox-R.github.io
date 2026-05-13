---
title: 快速开始
layout: page
permalink: /docs/quick-start.html
---

# 快速开始

这篇教程适合第一次使用 StoneAI 的用户。

如果你是小白用户，推荐优先使用 **CC Switch 一键配置**。它可以把 StoneAI 的 API Key 自动写入 Claude Code、Codex、Gemini 等客户端配置里，不需要你手动找配置文件，也不容易填错 Base URL。

你只需要完成三件事：

1. 登录 StoneAI。
2. 创建 API Key。
3. 使用 CC Switch 自动配置客户端。

## 推荐方式：CC Switch 一键配置

CC Switch 是 StoneAI 推荐给新手的首选配置方式。

适合你，如果你：

- 不熟悉终端和配置文件。
- 不知道 Claude、Codex、Gemini 应该分别填什么地址。
- 想快速把 API Key 填到本机客户端。
- 以后可能会同时使用多个客户端。

请优先阅读：

[CC Switch 一键配置教程](/docs/cc-switch.html)

## 1. 打开 StoneAI

在浏览器中打开：

```text
https://www.stoneai.fun
```

进入网站后，登录你的账号。

如果你还没有账号，请先注册账号，再继续后面的步骤。

## 2. 创建 API Key

登录后，进入控制台或令牌管理页面，找到类似下面的入口：

- API Key
- 令牌管理
- Token
- 密钥管理

点击创建新的 API Key。

建议名称这样填写：

| 使用软件 | API Key 名称建议 |
|---|---|
| Claude Code | `claude-code` |
| VS Code Claude Code | `vscode-claude-code` |
| Codex CLI | `codex-cli` |
| Cherry Studio | `cherry-studio` |
| OpenClaw | `openclaw` |

创建成功后，复制 API Key。

> API Key 只显示一次时，请立刻保存到安全的位置。不要发给别人。

## 3. 记住两个地址

StoneAI 常用地址有两个。

### Claude Code 使用这个地址

```text
https://www.stoneai.fun
```

这个地址通常用于 Claude Code、Claude 协议或 Anthropic 协议。

### OpenAI 兼容软件使用这个地址

```text
https://www.stoneai.fun/v1
```

这个地址通常用于 Codex CLI、Cherry Studio、OpenAI 兼容客户端。

## 4. 选择你的软件

如果你想省事，优先选择 CC Switch。只有在 CC Switch 不适合你的场景时，再看手动配置教程。

| 你想做什么 | 阅读教程 |
|---|---|
| 一键配置 Claude Code / Codex / Gemini | [CC Switch 教程](/docs/cc-switch.html) |
| 在终端里用 Claude Code | [Claude Code 教程](/docs/claude-code.html) |
| 在 VS Code 里用 Claude Code | [VS Code Claude Code 教程](/docs/vscode-claude-code.html) |
| 使用 Codex CLI | [Codex CLI 教程](/docs/codex.html) |
| 使用 Cherry Studio | [Cherry Studio 教程](/docs/cherry-studio.html) |
| 使用 OpenClaw | [OpenClaw 教程](/docs/openclaw.html) |

## 5. 配置成功的标志

如果你发送一句：

```text
你好，请简单介绍一下你自己。
```

软件能正常回复，就说明配置成功。

如果报错，请先看 [常见问题](/docs/faq.html)。
