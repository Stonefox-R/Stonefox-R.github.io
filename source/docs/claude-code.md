---
title: Claude Code 教程
layout: page
permalink: /docs/claude-code.html
---

# Claude Code 教程

Claude Code 是一个在命令行中使用的 AI 编程工具。配置 StoneAI 后，你可以在本地项目中直接和 Claude Code 对话，让它帮你读代码、改代码、解释报错。

## 准备工作

开始前，请确认你已经准备好：

| 项目 | 说明 |
|---|---|
| StoneAI 账号 | 打开 `https://www.stoneai.fun` 注册或登录 |
| API Key | 在 StoneAI 控制台创建 |
| 电脑终端 | Windows 用 PowerShell，macOS / Linux 用 Terminal |
| Node.js | Claude Code 需要 Node.js 环境 |

## 1. 安装 Node.js

先检查电脑是否已经安装 Node.js：

```bash
node --version
npm --version
```

如果能看到版本号，说明已经安装，可以继续下一步。

如果提示命令不存在，请先安装 Node.js。

### Windows

打开 PowerShell，执行：

```powershell
winget install OpenJS.NodeJS.LTS
```

安装完成后，重新打开 PowerShell。

### macOS

如果你已经安装 Homebrew，执行：

```bash
brew install node
```

### Ubuntu / Debian

执行：

```bash
sudo apt update
sudo apt install -y nodejs npm
```

## 2. 安装 Claude Code

执行：

```bash
npm install -g @anthropic-ai/claude-code
```

安装完成后检查版本：

```bash
claude --version
```

能看到版本号，说明安装成功。

## 3. 创建 Claude Code 专用 API Key

打开 StoneAI：

```text
https://www.stoneai.fun
```

登录后进入控制台，创建一个新的 API Key。

建议名称：

```text
claude-code
```

复制创建好的 API Key，后面会用到。

## 4. 配置 Claude Code

Claude Code 需要配置两个信息：

| 配置项 | 填写内容 |
|---|---|
| `ANTHROPIC_AUTH_TOKEN` | 你的 StoneAI API Key |
| `ANTHROPIC_BASE_URL` | `https://www.stoneai.fun` |

### macOS / Linux

创建配置目录：

```bash
mkdir -p ~/.claude
```

打开或创建配置文件：

```bash
nano ~/.claude/settings.json
```

写入下面内容：

```json
{
  "env": {
    "ANTHROPIC_AUTH_TOKEN": "这里填你的 StoneAI API Key",
    "ANTHROPIC_BASE_URL": "https://www.stoneai.fun"
  }
}
```

保存后退出。

### Windows

打开 PowerShell，执行：

```powershell
mkdir $env:USERPROFILE\.claude
notepad $env:USERPROFILE\.claude\settings.json
```

在记事本里写入：

```json
{
  "env": {
    "ANTHROPIC_AUTH_TOKEN": "这里填你的 StoneAI API Key",
    "ANTHROPIC_BASE_URL": "https://www.stoneai.fun"
  }
}
```

保存文件。

## 5. 跳过首次登录引导

如果 Claude Code 启动后一直要求登录，可以添加下面的配置。

### macOS / Linux

```bash
nano ~/.claude.json
```

写入：

```json
{
  "hasCompletedOnboarding": true
}
```

### Windows

```powershell
notepad $env:USERPROFILE\.claude.json
```

写入：

```json
{
  "hasCompletedOnboarding": true
}
```

## 6. 启动 Claude Code

进入你的项目目录：

```bash
cd your-project-folder
claude
```

输入测试消息：

```text
你好，请简单介绍一下当前项目。
```

如果 Claude Code 能正常回复，说明 StoneAI 配置成功。

## 常见错误

### 401 Unauthorized

通常是 API Key 填错了。

请检查：

- API Key 有没有复制完整。
- API Key 前后有没有多余空格。
- `ANTHROPIC_AUTH_TOKEN` 是否填写正确。

### 连接失败

请检查：

- `ANTHROPIC_BASE_URL` 是否是 `https://www.stoneai.fun`。
- 本机网络是否可以打开 StoneAI 官网。
- 终端是否需要重新打开。

### 仍然要求登录

请检查：

- `~/.claude/settings.json` 是否存在。
- `~/.claude.json` 是否包含 `hasCompletedOnboarding`。
- Windows 路径是否是 `%USERPROFILE%\.claude\settings.json`。
