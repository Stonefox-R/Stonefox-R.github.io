---
title: API 测试教程
description: 用最小请求分别验证 Chat Completions、Responses 和 Claude Messages 接口。
layout: page
permalink: /docs/api-test.html
---

客户端报错时，用同一个 API Key、模型和接口发送一条最小请求，可以缩小排查范围。**一次成功只证明该请求可用**，不能说明所有模型、流式传输、图片或工具调用都正常。

> 以下测试会产生真实模型调用，按账户当前规则计费。先选与你的客户端匹配的一种接口，无需把所有示例都执行一遍。

## 1. 选对接口

| 使用场景 | 测试接口 | 完整请求地址 |
|---|---|---|
| Cherry Studio / OpenClaw 的 OpenAI 兼容聊天配置 | Chat Completions | `https://www.stoneai.fun/v1/chat/completions` |
| Codex CLI | Responses | `https://www.stoneai.fun/v1/responses` |
| Claude Code / VS Code Claude Code / Anthropic 类型客户端 | Claude Messages | `https://www.stoneai.fun/v1/messages` |

模型名称以 StoneAI 控制台和当前密钥权限为准。将示例中的 `YOUR_MODEL_ID` 替换为支持所测接口的完整模型 ID。

## 2. 准备密钥

在 StoneAI「API 密钥」页面选择「复制密钥」。客户端的密钥输入框只填 Key；下面的 HTTP 请求头才使用 `Authorization: Bearer …` 格式。

以下 curl 示例适用于 **Bash**，包括 Linux、macOS 中的 Bash、Windows 的 Git Bash 或 WSL。在同一个终端先执行，随后粘贴密钥并回车；输入不会回显：

```bash
read -r -s -p "StoneAI API Key: " STONEAI_API_KEY
printf '\n'
```

Windows PowerShell 用户也可以直接使用后面的 PowerShell 示例，不要把 Bash 的多行续行符照搬到 PowerShell。

## 3. 发送一个最小请求

### OpenAI Chat Completions

```bash
curl -i --max-time 60 "https://www.stoneai.fun/v1/chat/completions" \
  -H "Authorization: Bearer $STONEAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "YOUR_MODEL_ID",
    "messages": [{"role": "user", "content": "你好，请简短回复。"}],
    "stream": false
  }'
```

### Responses（Codex）

```bash
curl -i --max-time 60 "https://www.stoneai.fun/v1/responses" \
  -H "Authorization: Bearer $STONEAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "YOUR_MODEL_ID",
    "input": "你好，请简短回复。",
    "stream": false
  }'
```

### Claude Messages

```bash
curl -i --max-time 60 "https://www.stoneai.fun/v1/messages" \
  -H "Authorization: Bearer $STONEAI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "anthropic-version: 2023-06-01" \
  -d '{
    "model": "YOUR_MODEL_ID",
    "max_tokens": 128,
    "messages": [{"role": "user", "content": "你好，请简短回复。"}]
  }'
```

### Windows PowerShell：Responses 示例

下面的示例用于验证 Codex 所需的 Responses 接口：

```powershell
$stoneaiSecureKey = Read-Host "StoneAI API Key" -AsSecureString
$stoneaiKey = [System.Net.NetworkCredential]::new("", $stoneaiSecureKey).Password
$stoneaiModel = Read-Host "StoneAI 模型 ID"
$stoneaiHeaders = @{ Authorization = "Bearer $stoneaiKey" }
$stoneaiBody = @{
    model = $stoneaiModel
    input = "Hello, reply briefly."
    stream = $false
} | ConvertTo-Json

Invoke-RestMethod -Method Post `
    -Uri "https://www.stoneai.fun/v1/responses" `
    -Headers $stoneaiHeaders `
    -ContentType "application/json" `
    -Body $stoneaiBody
```

## 4. 判断结果

curl 的 `-i` 会显示响应头。查看实际 API 响应的 HTTP 状态，再看正文是否有模型输出；某些代理可能先打印连接建立信息，那不是 API 的最终结果。

| 接口 | 通常在哪里找到文本 |
|---|---|
| Chat Completions | `choices[].message.content` |
| Responses | `output` 中 message 项的 `content`，查找 `type: "output_text"` 的文本 |
| Claude Messages | `content` 中 `type: "text"` 的文本 |

如果只有错误对象、空输出或未完成状态，先记录完整错误原因。不要只凭 HTTP 200 或成功获取模型列表，就认定对话功能可用。

## 5. 按错误继续排查

| 结果 | 下一步 |
|---|---|
| 401 | 检查完整密钥、密钥状态和请求头格式 |
| 403 | 阅读正文，区分分组/模型权限与网关拦截 |
| 404 | 检查域名和完整路径，确认接口类型受支持 |
| 模型不存在 / no available channel | 核对模型 ID、密钥分组、模型限制及当前渠道状态 |
| 429 / 额度不足 | 按返回信息检查余额、密钥额度或限流，不要连续重复请求 |
| 502 / 503 / 流中断 | 记录时间、模型、接口和请求 ID；稍后重试，并与客户端错误对照 |
| DNS、TLS 或超时错误 | 检查本机网络与代理；浏览器能打开首页不代表 API 请求链路正常 |

最小请求成功、客户端仍失败时，比较两者的**模型、实际地址、认证来源和请求协议**，再检查流式传输或工具调用等差异。更多处理步骤见 [常见问题](/docs/faq.html)。

测试完成后可在 Bash 中运行 `unset STONEAI_API_KEY`；PowerShell 中运行 `Remove-Variable stoneaiKey, stoneaiSecureKey`。分享错误信息时保留请求 ID，去掉密钥与包含认证信息的请求头。
