---
title: Codex CLI 教程
description: 为 Codex 配置 StoneAI provider、Responses 地址和独立 API Key。
layout: page
permalink: /docs/codex.html
---

Codex CLI 是在终端中使用的编程助手。已有 Codex 的用户，推荐先通过 **[CC Switch 一键配置](/docs/cc-switch.html)** 导入；下面适合需要自行管理配置文件的用户。

开始前，在 [StoneAI](https://www.stoneai.fun) 创建 API Key，并选择当前密钥有权限使用、支持 **Responses 接口**的模型。Chat Completions 测试成功，并不能替代 Responses 接口验证。

## 1. 安装 Codex CLI

下面使用 npm 安装。先安装 [Node.js LTS](https://nodejs.org/zh-cn/download)，重新打开终端，确认能运行：

```bash
node --version
npm --version
```

安装并检查 Codex：

```bash
npm install -g @openai/codex@latest
codex --version
```

## 2. 打开 config.toml

| 系统 | 文件位置 |
|---|---|
| macOS / Linux / WSL | `~/.codex/config.toml` |
| Windows | `%USERPROFILE%\.codex\config.toml` |

macOS / Linux / WSL：

```bash
mkdir -p ~/.codex
nano ~/.codex/config.toml
```

Windows PowerShell：

```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\.codex" | Out-Null
notepad "$env:USERPROFILE\.codex\config.toml"
```

## 3. 配置 StoneAI provider

将 `YOUR_MODEL_ID` 替换为控制台中的完整模型 ID：

```toml
model_provider = "stoneai"
model = "YOUR_MODEL_ID"

[model_providers.stoneai]
name = "StoneAI"
base_url = "https://www.stoneai.fun/v1"
wire_api = "responses"
env_key = "STONEAI_API_KEY"
```

| 配置项 | 作用 |
|---|---|
| `model_provider` | 选择实际使用的 provider，必须与下面的 `.stoneai` 对应 |
| `model` | 本次使用的模型 ID，不是网页上的展示别名 |
| `base_url` | StoneAI 的接口前缀，保留末尾 `/v1` |
| `wire_api` | 使用 Responses 协议 |
| `env_key` | 从名为 `STONEAI_API_KEY` 的环境变量读取密钥 |

**已有配置时先备份并合并。** 顶层的 `model_provider`、`model` 应放在第一个 `[表名]` 之前；不要把它们误写进某个 provider 表中，也不要重复声明同名字段。保留已有项目、权限和其他工具设置。

## 4. 在启动终端中设置 API Key

下面的设置只对当前终端及从它启动的程序生效。把 `YOUR_API_KEY` 替换为你的完整 StoneAI 密钥。

macOS / Linux / WSL：

```bash
export STONEAI_API_KEY="YOUR_API_KEY"
```

Windows PowerShell：

```powershell
$env:STONEAI_API_KEY = "YOUR_API_KEY"
```

本教程使用 `env_key` 读取独立变量，无需手动改写已有 `auth.json`。如果采用 CC Switch 导入，请按它实际生成的认证方式配置，避免混用两套教程。

希望新终端也可用时，可将变量添加到自己使用的 shell 配置；Windows 可在系统的「用户环境变量」中添加 `STONEAI_API_KEY`，之后重开终端。密钥不要写进项目仓库或分享截图。

## 5. 启动并验证

在刚才设置变量的终端里进入项目目录：

```bash
cd /path/to/your-project
codex
```

Windows 请换成实际项目路径。先确认界面显示的是预期模型和 StoneAI provider，再发送「你好，请简短回复」。收到回复后，可在 StoneAI 控制台核对调用记录。

## 按现象排查

| 现象 | 处理方法 |
|---|---|
| 缺少 `STONEAI_API_KEY` | 在启动 Codex 的同一个终端设置变量；新窗口不会自动继承旧窗口中的临时设置 |
| 401 / 密钥无效 | 检查环境变量对应的密钥是否有效，并查看报错中的请求域名 |
| 报错地址是 `api.openai.com` | 检查顶层 `model_provider` 是否为 `stoneai`，并核对启动参数、配置 profile 或项目配置是否覆盖了它 |
| 404 / 路径错误 | `base_url` 应为 `https://www.stoneai.fun/v1`，实际请求通常指向 `/v1/responses` |
| 模型不存在 / 无权限 | 检查模型 ID、密钥分组和 Responses 接口支持情况 |
| 流中断 / 503 / 压缩请求失败 | 保留具体错误、模型与请求 ID；用同一模型测试 Responses 接口，再判断是网络、路由或特定功能问题 |

Codex 的配置项会随版本变化。遇到不识别字段时，记录 `codex --version`，对照 [OpenAI 官方配置参考](https://developers.openai.com/codex/config-reference/) 调整；不要靠添加旧教程里的额外参数来排错。

进一步验证见 [API 测试教程](/docs/api-test.html)，通用错误处理见 [常见问题](/docs/faq.html)。
