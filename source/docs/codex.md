---
title: Codex CLI 教程
layout: page
permalink: /docs/codex.html
---

# Codex CLI 教程

Codex CLI 是 OpenAI 的命令行编程助手。配置 StoneAI 后，可以在本地项目中使用 Codex 读代码、写代码、运行命令和解释问题。

## 准备工作

请先准备：

| 项目 | 说明 |
|---|---|
| StoneAI 账号 | 打开 `https://www.stoneai.fun` 登录 |
| API Key | 在 StoneAI 控制台创建 |
| Node.js | 用于安装 Codex CLI |
| 终端 | Windows 用 PowerShell，macOS / Linux 用 Terminal |

## 1. 安装 Node.js

先检查是否已经安装：

```bash
node --version
npm --version
```

如果没有安装，请先安装 Node.js。

## 2. 安装 Codex CLI

执行：

```bash
npm install -g @openai/codex@latest
```

检查是否安装成功：

```bash
codex --version
```

## 3. 创建 Codex 专用 API Key

打开：

```text
https://www.stoneai.fun
```

登录后进入控制台，创建一个新的 API Key。

建议名称：

```text
codex-cli
```

复制 API Key。

## 4. 记住 Codex 使用的地址

Codex CLI 使用 OpenAI 兼容地址：

```text
https://www.stoneai.fun/v1
```

注意这里最后有 `/v1`。

## 5. 创建配置目录

### macOS / Linux

```bash
mkdir -p ~/.codex
```

### Windows PowerShell

```powershell
mkdir $env:USERPROFILE\.codex
```

## 6. 编写 config.toml

### macOS / Linux

```bash
nano ~/.codex/config.toml
```

### Windows

```powershell
notepad $env:USERPROFILE\.codex\config.toml
```

写入下面内容：

```toml
model_provider = "stoneai"
model = "gpt-5.3-codex"
model_reasoning_effort = "high"
approval_policy = "on-request"
sandbox_mode = "workspace-write"
disable_response_storage = true

[model_providers.stoneai]
name = "StoneAI"
base_url = "https://www.stoneai.fun/v1"
wire_api = "responses"
requires_openai_auth = true
```

如果你的账号使用的是其他 Codex 模型，请把：

```toml
model = "gpt-5.3-codex"
```

改成 StoneAI 控制台中展示的模型名称。

## 7. 编写 auth.json

### macOS / Linux

```bash
nano ~/.codex/auth.json
```

### Windows

```powershell
notepad $env:USERPROFILE\.codex\auth.json
```

写入：

```json
{
  "OPENAI_API_KEY": "这里填你的 StoneAI API Key"
}
```

保存后关闭。

## 8. 启动 Codex

进入项目目录：

```bash
cd your-project-folder
codex
```

发送测试消息：

```text
请总结这个项目的目录结构。
```

如果能正常回复，说明 Codex CLI 已经接入 StoneAI。

## 常见错误

### 401 Unauthorized

请检查 `auth.json` 里的 API Key 是否正确。

### 404 Not Found

请检查 `config.toml` 中的地址是否为：

```text
https://www.stoneai.fun/v1
```

### 模型不存在

请检查：

- `model` 是否填写为 StoneAI 支持的模型名称。
- API Key 是否有权限使用该模型。
- 模型名称有没有多余空格。
