---
title: API 测试教程
layout: page
permalink: /docs/api-test.html
---

# API 测试教程

这篇教程用于确认你的 StoneAI API Key 是否可用。

如果客户端报错，建议先用这里的方法测试。只要 API 测试能成功，说明 API Key 和 StoneAI 服务本身是可用的，问题通常在客户端配置上。

## 1. 准备 API Key

打开：

```text
https://www.stoneai.fun
```

登录后创建或复制你的 API Key。

下面示例中的：

```text
YOUR_API_KEY
```

都需要替换成你的真实 API Key。

## 2. OpenAI 兼容接口测试

如果你使用的是 Cherry Studio、Codex CLI 或其他 OpenAI 兼容客户端，测试这个接口。

```bash
curl -X POST "https://www.stoneai.fun/v1/chat/completions" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gpt-5.2",
    "messages": [
      {
        "role": "user",
        "content": "你好，请用一句话介绍你自己。"
      }
    ]
  }'
```

如果你的账号使用的是其他模型，请把：

```json
"model": "gpt-5.2"
```

改成 StoneAI 控制台展示的模型名称。

## 3. Responses 接口测试

如果你使用 Codex CLI，可以测试 Responses 接口。

```bash
curl -X POST "https://www.stoneai.fun/v1/responses" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gpt-5.3-codex",
    "input": "请用一句话说明当前模型是否可用。"
  }'
```

## 4. Claude 协议接口测试

如果你使用 Claude Code，可以测试 Claude Messages 接口。

```bash
curl -X POST "https://www.stoneai.fun/v1/messages" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -H "anthropic-version: 2023-06-01" \
  -d '{
    "model": "claude-sonnet-4-5",
    "max_tokens": 256,
    "messages": [
      {
        "role": "user",
        "content": "你好，请用一句话介绍你自己。"
      }
    ]
  }'
```

如果你的账号使用的是其他 Claude 模型，请把 `claude-sonnet-4-5` 改成 StoneAI 控制台展示的模型名称。

## 5. 怎么判断成功

如果返回内容中能看到模型回复，例如：

```json
{
  "choices": [
    {
      "message": {
        "content": "你好，我是一个 AI 助手。"
      }
    }
  ]
}
```

就说明 API Key 可以正常使用。

返回格式可能和示例略有不同，只要能看到正常文本回复即可。

## 6. 怎么判断失败

### 401 Unauthorized

说明 API Key 有问题。

请检查：

- API Key 是否复制完整。
- 是否忘记加 `Bearer`。
- API Key 前后是否有空格。

### 404 Not Found

说明接口地址可能填错。

OpenAI 兼容接口应使用：

```text
https://www.stoneai.fun/v1
```

Claude Code 配置中的 Base URL 应使用：

```text
https://www.stoneai.fun
```

### 模型不存在

请检查模型名称是否正确。

模型名称要以 StoneAI 控制台展示为准。
