---
title: 常见问题
layout: page
permalink: /docs/faq.html
---

# 常见问题

这篇文档汇总 StoneAI 使用过程中最常见的问题。

## 1. API Key 是什么？

API Key 可以理解为软件访问 StoneAI 的密码。

你把 API Key 填到 Claude Code、Codex CLI、Cherry Studio 等软件里，这些软件就可以通过 StoneAI 调用模型。

请不要把 API Key 发给别人，也不要放到公开网站或公开仓库里。

## 2. Base URL 应该填哪个？

不同软件填写不同地址。

| 软件 | Base URL |
|---|---|
| Claude Code | `https://www.stoneai.fun` |
| VS Code Claude Code | `https://www.stoneai.fun` |
| Codex CLI | `https://www.stoneai.fun/v1` |
| Cherry Studio | `https://www.stoneai.fun/v1` |
| OpenClaw OpenAI 配置 | `https://www.stoneai.fun/v1` |

最常见错误是：

- Claude Code 里误填了 `/v1`。
- Cherry Studio 或 Codex CLI 里忘记填 `/v1`。

## 3. 为什么提示 401 Unauthorized？

通常是 API Key 错了。

请检查：

- API Key 是否复制完整。
- API Key 前面是否写了 `Bearer`。
- `Bearer` 和 API Key 中间是否有一个空格。
- API Key 前后是否有多余空格。
- 是否使用了已经删除或过期的 API Key。

正确格式：

```http
Authorization: Bearer sk-xxxxxxxx
```

## 4. 为什么提示 404 Not Found？

通常是地址填错了。

请按软件检查：

| 软件 | 正确地址 |
|---|---|
| Claude Code | `https://www.stoneai.fun` |
| OpenAI 兼容客户端 | `https://www.stoneai.fun/v1` |

如果地址正确，再检查模型名称是否填写错误。

## 5. 为什么提示模型不存在？

可能原因：

- 模型名称写错。
- 当前账号没有开通该模型。
- 当前 API Key 没有权限使用该模型。
- 模型名称里多了空格。

请以 StoneAI 控制台展示的模型名称为准。

## 6. 为什么 Claude Code 一直要求登录？

请检查 Claude Code 配置文件。

macOS / Linux：

```text
~/.claude/settings.json
~/.claude.json
```

Windows：

```text
%USERPROFILE%\.claude\settings.json
%USERPROFILE%\.claude.json
```

`settings.json` 应包含：

```json
{
  "env": {
    "ANTHROPIC_AUTH_TOKEN": "你的 StoneAI API Key",
    "ANTHROPIC_BASE_URL": "https://www.stoneai.fun"
  }
}
```

`.claude.json` 可以包含：

```json
{
  "hasCompletedOnboarding": true
}
```

## 7. 为什么 Codex CLI 不能用？

请检查两个文件：

| 文件 | 作用 |
|---|---|
| `~/.codex/config.toml` | 配置模型和 Base URL |
| `~/.codex/auth.json` | 保存 API Key |

`config.toml` 中应包含：

```toml
base_url = "https://www.stoneai.fun/v1"
```

`auth.json` 中应包含：

```json
{
  "OPENAI_API_KEY": "你的 StoneAI API Key"
}
```

## 8. 为什么 Cherry Studio 不能用？

请检查：

- 服务商类型是否选择 OpenAI 兼容。
- API 地址是否是 `https://www.stoneai.fun/v1`。
- API Key 是否正确。
- 模型名称是否正确。
- 服务商是否已经启用。

## 9. 配置改了为什么还是不生效？

很多客户端会缓存配置。

建议按顺序尝试：

1. 保存配置文件。
2. 关闭当前软件。
3. 关闭所有终端窗口。
4. 重新打开软件。
5. 再测试一次。

## 10. 可以把一个 API Key 给多个软件用吗？

可以，但不建议。

更推荐：

| 软件 | API Key |
|---|---|
| Claude Code | 单独一个 |
| Codex CLI | 单独一个 |
| Cherry Studio | 单独一个 |
| OpenClaw | 单独一个 |

这样更容易查看消耗，也更方便停用某个软件的权限。

## 11. 我应该先排查哪里？

推荐顺序：

1. 确认 API Key 没填错。
2. 确认 Base URL 没填错。
3. 确认模型名称没填错。
4. 用 [API 测试教程](/docs/api-test.html) 测试接口。
5. 重启客户端或终端。
