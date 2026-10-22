---
title: 常见问题
description: 按密钥、地址、模型和客户端环境排查接入错误。
layout: page
permalink: /docs/faq.html
---

排查时先记录**客户端名称和版本、请求时间、模型 ID、实际请求地址、错误正文和请求 ID**。这些信息比「不能用」更容易定位问题；分享前去掉 API Key。

推荐顺序：**密钥 → 地址与协议 → 模型权限 → 最小 API 请求 → 客户端差异**。

## API Key 应该怎么填？

API Key 是软件调用 StoneAI 的凭据，与网站登录密码不同。在「API 密钥」页面用「复制密钥」获取完整内容。

- 客户端的 API Key 输入框、环境变量、配置文件：只填密钥本身，**不加 `Bearer`**。
- 自行构造 HTTP 请求：使用 `Authorization: Bearer YOUR_API_KEY`。
- 「复制连接信息」可能包含地址等额外信息，不能将整段内容当作 API Key。

一个 Key 可以用于多个客户端；按用途分别创建，可以更方便地查看调用与停用某个客户端。若密钥已公开，停用旧 Key 并创建新 Key。

## Base URL 应该填哪个？

| 客户端 / 服务商类型 | 本站教程使用的地址 |
|---|---|
| Claude Code、VS Code Claude Code | `https://www.stoneai.fun` |
| Codex CLI | `https://www.stoneai.fun/v1` |
| Cherry Studio：OpenAI 兼容类型 | `https://www.stoneai.fun/v1` |
| Cherry Studio：Anthropic 类型 | `https://www.stoneai.fun` |
| OpenClaw：本文的 OpenAI 兼容配置 | `https://www.stoneai.fun/v1` |

Base URL 是前缀，客户端会补全具体接口路径。若版本自动添加 `/v1`，检查最终地址，避免重复成 `/v1/v1`。完整 HTTP 请求示例见 [API 测试教程](/docs/api-test.html)。

## 401、403、404、429 和 5xx 分别怎么处理？

| 错误 | 先检查什么 |
|---|---|
| 401 Unauthorized | 密钥是否完整、已启用、未过期；客户端是否读到了预期凭据 |
| 403 Forbidden | 错误正文是否说明分组或模型无权限；若返回 HTML，检查是否来自前置网关 |
| 404 Not Found | 域名、接口路径、是否重复 `/v1`，以及该接口是否受支持 |
| 429 Too Many Requests | 区分请求频率限制与额度问题；按返回信息等待或检查额度 |
| 502 / 503 | 检查上游连接、当前渠道和模型路由；记录请求 ID，稍后重试 |

状态码只是线索，具体原因以错误正文为准。例如 `no available channel` 既要核对模型和分组，也可能与当前渠道状态有关，不能直接认定密钥无效。

## 余额还有，为什么仍提示额度不足？

账户余额、密钥自身额度、到期时间和可用分组是不同的限制。先核对报错具体指向哪一项，再到 StoneAI 控制台查看对应设置。

如果账户使用订阅，还需核对订阅是否生效、到期以及其适用范围。金额、计费顺序和模型权限以 StoneAI 当前页面为准。

## 模型在列表里，为什么仍不能调用？

模型列表不一定等同于当前密钥、当前协议的可用范围。请依次检查：

1. 模型 ID 是否完整，大小写、字符和空格是否一致。
2. 密钥分组和模型限制是否允许该模型。
3. 客户端使用的是 Chat Completions、Responses 还是 Messages。
4. 当前渠道是否可用，错误是否涉及某个特定功能。

普通文字聊天成功，也不代表图片、工具调用、联网搜索或上下文压缩都受支持。

## Claude Code 或 VS Code 仍要求登录

CLI 先检查当前运行用户的 `~/.claude/settings.json`；Windows 路径为 `%USERPROFILE%\.claude\settings.json`。确认 `env` 中包含正确的 `ANTHROPIC_AUTH_TOKEN` 和 `ANTHROPIC_BASE_URL`。

VS Code 还要检查用户设置中的 `claudeCode.environmentVariables`。扩展的聊天面板与终端 CLI 是不同入口，远程窗口也可能运行在不同机器上。

保存后重开 CLI，或在 VS Code 执行 `Developer: Reload Window`。不要用覆盖引导状态文件、删除凭据目录的方式代替配置排查。具体步骤见 [Claude Code](/docs/claude-code.html) 和 [VS Code 教程](/docs/vscode-claude-code.html)。

## Codex 为什么连到了 OpenAI 官方地址？

检查 `config.toml` 顶层的 `model_provider = "stoneai"`，是否与 `[model_providers.stoneai]` 对应；仅添加 `base_url`，不一定会选中这套 provider。

再检查启动参数、profile 或项目配置是否覆盖了选择。按本站手动教程配置时，还要在启动 Codex 的进程环境中提供 `STONEAI_API_KEY`。CC Switch 生成的配置可能采用另一种凭据保存方式，应按实际配置排查。

不要把 StoneAI 密钥拿去验证 OpenAI 官方地址。完整配置见 [Codex CLI 教程](/docs/codex.html)。

## 配置保存了，为什么还是旧设置？

1. 确认修改的是当前用户、当前机器上的文件，并且格式有效。
2. 使用 CC Switch 时，确认配置已经启用。
3. 退出现有客户端后重开；修改用户环境变量后，需要新开终端。
4. 检查项目设置、启动参数、扩展设置或后台服务是否有覆盖值。
5. 涉及模型切换时，新建会话再验证。

OpenClaw 的后台 Gateway 不一定继承当前终端的变量，详见 [OpenClaw 教程](/docs/openclaw.html)。

## 最小 API 请求成功，为什么客户端仍失败？

先比较两者是否使用**同一密钥、同一模型、同一地址和同一协议**。例如 Chat Completions 成功，不能证明 Codex 所需的 Responses 正常。

这些都一致时，再检查客户端额外发送的参数、流式传输、工具调用以及较长的上下文。保留失败时间与请求 ID，结合 [API 测试](/docs/api-test.html) 的结果定位，不要连续重试相同的大请求。
