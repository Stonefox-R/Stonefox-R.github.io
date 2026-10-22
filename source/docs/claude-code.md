---
title: Claude Code 教程
description: 安装 Claude Code，配置 StoneAI 地址与密钥，并验证终端中的首次调用。
layout: page
permalink: /docs/claude-code.html
---

Claude Code 是在终端中使用的编程助手，可以帮助你阅读项目、修改代码和解释报错。已有客户端、希望自动配置时，优先使用 **[CC Switch 一键配置](/docs/cc-switch.html)**。

下面介绍手动配置。开始前，请在 [StoneAI](https://www.stoneai.fun) 创建 API Key，并确认目标模型支持 Claude Messages 接口。

## 1. 安装并检查客户端

推荐按 [Claude Code 官方安装说明](https://code.claude.com/docs/en/setup) 安装。原生安装方式不要求先安装 Node.js。

### macOS / Linux / WSL

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

### Windows

在 PowerShell 中通过 WinGet 安装：

```powershell
winget install Anthropic.ClaudeCode
```

Windows 的 shell 与系统要求、其他安装方式见官方说明。若已使用 npm 安装，也可以保留现有安装；不要为了接入 StoneAI 重复安装多份客户端。

安装完成后重新打开终端，检查：

```bash
claude --version
```

若提示命令不存在，先解决安装或 PATH 问题；这一步还没有连接 StoneAI。

## 2. 打开用户配置文件

| 系统 | 文件位置 |
|---|---|
| macOS / Linux / WSL | `~/.claude/settings.json` |
| Windows | `%USERPROFILE%\.claude\settings.json` |

macOS / Linux / WSL：

```bash
mkdir -p ~/.claude
nano ~/.claude/settings.json
```

Windows PowerShell：

```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\.claude" | Out-Null
notepad "$env:USERPROFILE\.claude\settings.json"
```

> 如果文件已有内容，先备份，再把下方字段合并到已有的 `env` 对象中，保留其他设置。不要把整个文件覆盖为空白示例。

## 3. 填写 StoneAI 地址和密钥

```json
{
  "env": {
    "ANTHROPIC_AUTH_TOKEN": "YOUR_API_KEY",
    "ANTHROPIC_BASE_URL": "https://www.stoneai.fun"
  }
}
```

把 `YOUR_API_KEY` 替换成从 StoneAI「API 密钥」页面复制的完整密钥，保留两侧引号。密钥值不加 `Bearer`，地址不加 `/v1`。

这里配置在当前用户目录下，可供多个项目使用。不要把含密钥的配置复制到准备提交的项目文件中。

## 4. 指定模型并启动

进入自己的项目目录，将下面的 `YOUR_MODEL_ID` 替换为 StoneAI 中可用的完整模型 ID：

```bash
cd /path/to/your-project
claude --model "YOUR_MODEL_ID"
```

Windows 请把目录换为实际路径，例如 `cd "C:\Projects\my-app"`。首次运行时，按提示完成界面设置和项目确认。

先发送一句简单消息：

```text
你好，请简短回复。
```

收到回复后，可执行 `/status` 核对当前模型、API 地址和凭据来源，并在 StoneAI 控制台核对调用记录。随后再开始阅读或修改项目。

## 5. 按现象排查

| 现象 | 处理方法 |
|---|---|
| 401 / 无效密钥 | 检查 `ANTHROPIC_AUTH_TOKEN`，确认密钥完整、已启用且未过期 |
| 仍要求登录 | 检查配置是否在当前运行用户的目录下、JSON 是否有效；用户配置应在启动前保存，之后退出客户端重开 |
| 提示多个认证来源冲突 | 用 `/status` 核对来源；检查已有环境变量或其他配置是否仍指定另一套凭据，再按提示处理冲突 |
| 404 / 连接失败 | 确认 Base URL 是 `https://www.stoneai.fun`，再查看报错中的实际地址和网络错误 |
| 无权使用模型 / 没有可用渠道 | 核对模型 ID、密钥分组、模型限制，以及该模型的 Messages 接口支持情况 |
| 切换模型后出现 thinking 签名错误 | 先新建会话验证；保留旧会话，避免直接修改或删除历史文件 |

不要通过覆盖 `~/.claude.json` 来跳过登录：引导状态不能修复密钥或地址配置。不同版本的引导行为可能变化，具体配置项可参阅 [官方网关接入说明](https://code.claude.com/docs/en/llm-gateway-connect)。

终端已可用后，可继续配置 [VS Code 扩展](/docs/vscode-claude-code.html)。仍无法定位时，按 [API 测试教程](/docs/api-test.html) 测试 Messages 接口。
