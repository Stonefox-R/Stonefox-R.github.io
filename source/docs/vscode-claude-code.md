---
title: VS Code Claude Code 教程
description: 安装官方扩展，在 VS Code 用户设置中配置 StoneAI，并区分本地与远程环境。
layout: page
permalink: /docs/vscode-claude-code.html
---

这篇教程用于 VS Code 内的 **Claude Code 聊天面板**。扩展自带运行所需的 CLI；只有你还想在集成终端运行 `claude` 命令时，才需要另行安装 [Claude Code CLI](/docs/claude-code.html)。

开始前，请准备已安装的 VS Code、StoneAI API Key，以及可通过 Claude Messages 接口使用的模型 ID。

## 1. 安装官方扩展

1. 打开 VS Code 的扩展视图：Windows / Linux 按 `Ctrl+Shift+X`，macOS 按 `Cmd+Shift+X`。
2. 搜索 `Claude Code`，核对发布者为 **Anthropic**。
3. 安装官方扩展，按提示重新加载窗口。

也可从 [官方 VS Code 接入说明](https://code.claude.com/docs/en/vs-code) 进入扩展安装页，避免安装同名的第三方扩展。

## 2. 打开用户设置 JSON

在命令面板中搜索：

```text
Preferences: Open User Settings (JSON)
```

命令面板快捷键为 Windows / Linux 的 `Ctrl+Shift+P`，或 macOS 的 `Cmd+Shift+P`。

选择**用户设置**，不要把密钥写进项目中的 `.vscode/settings.json`。如果已有设置，保留其他字段，合并下面的 `claudeCode.environmentVariables` 数组；JSON 字段之间用逗号分隔。

## 3. 设置扩展使用的地址和密钥

```json
{
  "claudeCode.environmentVariables": [
    {
      "name": "ANTHROPIC_BASE_URL",
      "value": "https://www.stoneai.fun"
    },
    {
      "name": "ANTHROPIC_AUTH_TOKEN",
      "value": "YOUR_API_KEY"
    },
    {
      "name": "ANTHROPIC_MODEL",
      "value": "YOUR_MODEL_ID"
    }
  ]
}
```

替换 `YOUR_API_KEY` 和 `YOUR_MODEL_ID`。密钥不加 `Bearer`，地址不加 `/v1`。

扩展和独立 CLI 可以共用 `~/.claude/settings.json` 中的部分设置，但扩展自身的登录检查也会读取 `claudeCode.environmentVariables`。终端已经能调用时，仍需确认扩展拿到了正确凭据。

如果同时维护多处配置，请保持地址、密钥与模型一致。设置同步、导出配置或分享排错信息前，要去掉密钥值。

## 4. 重新加载并开始会话

保存设置后，在命令面板执行：

```text
Developer: Reload Window
```

打开项目文件夹，从 Claude Code 图标或命令面板进入聊天面板，新建会话并发送：

```text
你好，请简短回复。
```

收到回复后，在 StoneAI 控制台核对调用记录，再开始项目任务。

> 在 VS Code 集成终端中执行 `claude`，验证的是终端里的 CLI。要确认扩展配置成功，需要在扩展聊天面板中发送消息。

## 本地、WSL 和远程环境

Remote SSH、WSL、开发容器可能让扩展运行在另一套环境中。应在**扩展实际运行的环境**配置地址和密钥，不要假设远程进程能读取本机用户目录或终端变量。

排查时先确认窗口左下角显示的环境，再检查扩展安装位置和对应用户设置。

## 遇到问题时

| 现象 | 处理方法 |
|---|---|
| 扩展仍要求登录 | 检查用户设置 JSON 是否有效、变量名是否正确，再重新加载窗口 |
| CLI 可用，但面板不能用 | 检查扩展的 `environmentVariables`，以及本地和远程环境是否一致 |
| 面板可用，但终端提示找不到 `claude` | 另外安装独立 CLI；扩展不会自动把命令加入系统 PATH |
| 401 / 404 / 模型错误 | 按 [常见问题](/docs/faq.html) 检查密钥、地址、模型与协议 |

版本不同可能影响设置入口，网关凭据的配置方式以 [官方网关接入说明](https://code.claude.com/docs/en/llm-gateway-connect) 为准。
