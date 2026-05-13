---
title: VS Code Claude Code 教程
layout: page
permalink: /docs/vscode-claude-code.html
---

# VS Code Claude Code 教程

这篇教程适合想在 VS Code 里使用 Claude Code 的用户。

如果你还没有配置 Claude Code CLI，请先完成 [Claude Code 教程](/docs/claude-code.html)。

## 1. 准备工作

请先确认：

| 项目 | 是否需要 |
|---|---|
| 已安装 VS Code | 需要 |
| 已安装 Claude Code | 需要 |
| 已配置 StoneAI API Key | 需要 |
| Claude Code 在终端中可用 | 需要 |

先在终端中执行：

```bash
claude --version
```

如果能看到版本号，继续下一步。

## 2. 安装 VS Code 扩展

打开 VS Code。

进入扩展页面，搜索：

```text
Claude Code
```

安装 Claude Code 扩展。

安装完成后，建议重启 VS Code。

## 3. 打开项目

在 VS Code 中打开你的项目文件夹。

可以通过菜单操作：

```text
File -> Open Folder
```

也可以在终端进入项目目录后执行：

```bash
code .
```

## 4. 启动 Claude Code

在 VS Code 中可以通过以下方式启动：

- 点击左侧 Claude Code 图标。
- 打开命令面板，搜索 `Claude Code`。
- 在终端中直接执行 `claude`。

## 5. 测试

发送一条消息：

```text
请总结这个项目主要是做什么的。
```

如果能正常回复，说明 VS Code 已经成功使用 StoneAI 配置。

## 6. 如果 VS Code 里不能用

先确认终端里是否能用：

```bash
claude
```

如果终端也不能用，回到 [Claude Code 教程](/docs/claude-code.html) 检查配置。

如果终端能用，VS Code 不能用，请尝试：

1. 重启 VS Code。
2. 重新打开项目目录。
3. 重启电脑。
4. 检查 VS Code 是否能读取当前用户目录下的 Claude Code 配置。

## 7. 配置文件位置

| 系统 | Claude Code 配置文件 |
|---|---|
| macOS / Linux | `~/.claude/settings.json` |
| Windows | `%USERPROFILE%\.claude\settings.json` |

配置内容应包含：

```json
{
  "env": {
    "ANTHROPIC_AUTH_TOKEN": "你的 StoneAI API Key",
    "ANTHROPIC_BASE_URL": "https://www.stoneai.fun"
  }
}
```
