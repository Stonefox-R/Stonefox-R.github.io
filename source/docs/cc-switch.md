---
title: CC Switch 一键配置教程
layout: page
permalink: /docs/cc-switch.html
---

# CC Switch 一键配置教程

CC Switch 是 StoneAI 推荐给小白用户的首选配置方式。

它的作用很简单：你在 StoneAI 创建 API Key 后，不需要手动编辑 Claude Code、Codex 或 Gemini 的配置文件，直接在 StoneAI 页面里选择「CC 切换」，再选择客户端和模型，就可以打开 CC Switch 完成配置。

## 为什么推荐新手先用 CC Switch

手动配置 AI 客户端时，最容易出错的地方有三个：

- API Key 复制错。
- Claude Code 和 OpenAI 兼容客户端的 Base URL 填混。
- 不知道配置文件应该放在哪个目录。

CC Switch 可以帮你减少这些步骤。对新手来说，它比手动配置更直观，也更容易排查问题。

## 适合谁使用

如果你符合下面任意一种情况，建议优先使用 CC Switch：

- 第一次使用 StoneAI。
- 想配置 Claude Code、Codex 或 Gemini。
- 不想手动改本机配置文件。
- 想以后快速切换不同模型或不同客户端。

## 1. 先安装 CC Switch

在开始前，请先安装 CC Switch。

下载地址和安装教程看这里：

[CC Switch 下载与安装教程](https://www.runoob.com/ai-agent/cc-switch.html)

安装完成后，不需要先手动添加配置，继续按下面步骤在 StoneAI 里操作。

## 2. 在 StoneAI 创建 API Key

打开 StoneAI：

```text
https://www.stoneai.fun
```

进入「API 密钥」页面，点击右上角「创建 API 密钥」。

建议按用途创建不同的 Key，例如：

| 用途 | 名称建议 |
|---|---|
| Claude Code | `claude-code` |
| Codex | `codex` |
| Gemini | `gemini` |

创建完成后，在 API Key 列表右侧点击「更多」按钮，然后选择「CC 切换」。

![在 API 密钥右侧菜单选择 CC 切换](/img/ccswitch-api-key-menu.svg)

## 3. 选择客户端和模型

点击「CC 切换」后，会出现「填入 CC Switch」窗口。

你需要选择：

| 项目 | 怎么选 |
|---|---|
| 应用 | 选择你要配置的客户端，例如 `Claude`、`Codex` 或 `Gemini` |
| 名称 | 可以保持默认，也可以改成自己好记的名称 |
| 主模型 | 选择你要使用的模型 |

选好后，点击「打开 CC Switch」。

![选择客户端和模型后打开 CC Switch](/img/ccswitch-fill-dialog.svg)

## 4. 在 CC Switch 中确认配置

浏览器会尝试唤起 CC Switch。

如果系统弹出确认窗口，请选择允许打开 CC Switch。

进入 CC Switch 后，检查下面信息是否正确：

| 项目 | 说明 |
|---|---|
| 应用 | 是否是你刚才选择的客户端 |
| 模型 | 是否是你想使用的模型 |
| API Key | 是否来自 StoneAI |
| Base URL | 是否已自动填写 |

确认无误后保存或启用配置。

## 5. 启动客户端测试

配置完成后，打开你刚才选择的客户端。

如果是 Claude Code：

```bash
claude
```

如果是 Codex：

```bash
codex
```

发送测试消息：

```text
你好，请用一句话介绍你自己。
```

能正常回复，就说明配置成功。

## 6. 常见问题

### 点击「打开 CC Switch」没有反应

请先确认 CC Switch 已经安装。

如果还没有安装，请回到这里查看下载教程：

[CC Switch 下载与安装教程](https://www.runoob.com/ai-agent/cc-switch.html)

### 选不到想用的模型

请确认你的 API Key 所在分组是否支持该模型。

如果不确定，回到 StoneAI 的 API Key 页面，检查该 Key 的分组和可用模型。

### 配置后客户端还是不能用

请尝试：

1. 关闭客户端。
2. 关闭当前终端窗口。
3. 重新打开终端。
4. 再启动客户端测试。

如果仍然失败，可以回到 StoneAI 重新执行一次「CC 切换」。

## 手动配置什么时候需要看

大多数新手只需要使用 CC Switch。

只有在下面情况中，才建议看手动配置教程：

- 你不想安装 CC Switch。
- 你需要在服务器或无图形界面环境中配置。
- 你想完全手动管理配置文件。

手动配置教程：

- [Claude Code 教程](/docs/claude-code.html)
- [Codex CLI 教程](/docs/codex.html)
- [Cherry Studio 教程](/docs/cherry-studio.html)
