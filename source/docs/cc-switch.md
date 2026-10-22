---
title: CC Switch 一键配置教程
description: 从 StoneAI 密钥页面导入 Claude Code、Codex 或 Gemini 配置。
layout: page
permalink: /docs/cc-switch.html
---

**推荐新手从这里开始。** CC Switch 可以管理 Claude Code、Codex 和 Gemini 的本机配置。StoneAI 网页负责生成导入信息，CC Switch 负责在本机确认、保存和切换配置。

按下面的图文步骤操作，图片均可点击放大。客户端图片来自 CC Switch 官方 4.0 文档；网站部分为按当前界面字段绘制的操作示意图，图中的名称和模型仅供演示。

## 1. 准备客户端和 CC Switch

先在你准备使用 AI 工具的电脑上，从 [CC Switch 项目发布页](https://github.com/farion1231/cc-switch/releases) 下载适合系统的安装包。安装操作也可参考 [中文安装教程](https://www.runoob.com/ai-agent/cc-switch.html)。

同时安装目标客户端：[Claude Code](/docs/claude-code.html) 或 [Codex CLI](/docs/codex.html)。选择 Gemini 时，也需要先安装对应客户端。**CC Switch 不会代替客户端运行对话。**

新版 CC Switch 可以在「应用」页查看客户端版本与安装状态。对照下图，确认准备使用的 Claude Code 或 Codex 已被识别；没有「应用」页的旧版本，可以在终端运行 `claude --version` 或 `codex --version` 检查。

{% guide_figure /img/cc-switch/apps-installed.webp 1560 580 "CC Switch 官方应用页截图，标出 Claude Code 和 Codex 的安装状态" "图 1 · 客户端安装检查。① Claude Code；② Codex。官方截图已裁剪并添加标记，安装路径和版本以你的电脑为准。" %}

浏览器和 CC Switch 应在同一台电脑上运行；远程服务器或无桌面环境更适合使用手动配置。

## 2. 从 API 密钥页面导入

1. 登录 [StoneAI](https://www.stoneai.fun)，进入「API 密钥」。
2. 点击「创建 API 密钥」，填写名称并核对分组、额度和有效期。已有可用密钥可以直接使用。
3. 找到这条密钥，打开右侧的三点操作菜单。
4. 选择 **「CC Switch」**，打开「填入 CC Switch」窗口。

{% guide_figure /img/ccswitch-api-key-menu.svg 1000 540 "StoneAI API 密钥操作示意：打开三点菜单，选择 CC Switch" "图 2 · 网站操作示意。① 打开密钥所在行的三点菜单；② 选择 CC Switch。" %}

无需提前手动复制密钥。该操作会将所选密钥带入本机导入流程。

## 3. 选择应用和模型

| 字段 | 填写方式 |
|---|---|
| 应用 | 选择 `Claude`、`Codex` 或 `Gemini`，与实际安装的客户端一致 |
| 名称 | 给这套配置起一个易识别的名字，例如 `StoneAI Codex` |
| 主模型 | 必选；选择当前密钥有权限使用、且与客户端协议兼容的模型 |
| Haiku / Sonnet / Opus 模型 | 仅 Claude 显示的可选项；需要分别指定这些模型角色时再填 |

{% guide_figure /img/ccswitch-fill-dialog.svg 1000 670 "StoneAI 填入 CC Switch 操作示意：选择 Codex、填写名称和主模型，再打开 CC Switch" "图 3 · 网站操作示意，以 Codex 为例。依次完成应用、名称、主模型，然后点击打开 CC Switch；YOUR_MODEL_ID 需要替换成实际可用模型。" %}

选好后点击「打开 CC Switch」。切换应用会清空之前选择的模型，请重新选择主模型。

> 模型下拉列表来自账户可见模型，仍需满足所选密钥的分组和模型限制。不要仅凭名称或出现在列表中，就判断某个模型一定可用于当前客户端。

## 4. 在本机确认并启用

浏览器会请求打开 `ccswitch://` 链接。确认目标应用是已安装的 CC Switch 后，允许打开。

在 CC Switch 的导入界面核对：

| 项目 | 需要确认的内容 |
|---|---|
| 应用与名称 | 与网页中所选一致 |
| 模型 | 是你准备使用的完整模型 ID |
| API Key | 是刚才选择的 StoneAI 密钥 |
| Base URL | Claude 使用 `https://www.stoneai.fun`；Codex 使用 `https://www.stoneai.fun/v1` |

确认导入，并将该配置设为当前启用项。导入窗口的具体按钮名称可能随 CC Switch 版本变化。

在对应应用的供应商列表中，找到你刚导入的 **StoneAI** 配置，点击卡片上的「切换」或「启用」。新版直连界面通常显示为三角形按钮；成功后，该卡片会显示「使用中」。

{% guide_figure /img/cc-switch/provider-active.webp 1580 582 "CC Switch 官方供应商页截图，标出切换按钮与使用中状态" "图 4 · 客户端启用检查。① 切换按钮；② 使用中状态。官方截图中的供应商仅用于展示位置，实际请选择你导入的 StoneAI 配置。" %}

> 导入链接中包含密钥。不要把该链接或包含完整密钥的截图分享给他人。

## 5. 重新打开客户端验证

先退出已有客户端会话，再启动目标客户端。Claude Code 执行：

```bash
claude
```

Codex 执行：

```bash
codex
```

发送「你好，请简短回复」。收到回复后，可在 StoneAI 控制台核对调用记录，确认使用了预期密钥。

## 遇到问题时

| 现象 | 处理方法 |
|---|---|
| 点击后没有打开 CC Switch | 确认软件已安装并能独立启动；检查浏览器是否拦截外部应用，再从密钥菜单重新导入 |
| 在手机或远程浏览器中点击 | 改为在安装 CC Switch 的那台电脑上操作 |
| 提示先选择主模型 | 返回弹窗选择主模型；切换应用后需要重新选择 |
| 找不到需要的模型 | 核对账户可见模型、所选密钥的分组和模型限制 |
| 已导入但客户端仍用旧配置 | 在 CC Switch 中确认已启用正确配置，退出客户端后重开；再检查终端环境变量或项目配置是否仍指向其他服务 |
| 启动时出现 401、404 或模型错误 | 按 [常见问题](/docs/faq.html) 核对错误详情；必要时测试对应协议接口 |

需要自行管理配置文件时，继续阅读 [Claude Code](/docs/claude-code.html)、[Codex CLI](/docs/codex.html)；纯聊天使用场景可阅读 [Cherry Studio](/docs/cherry-studio.html)。

客户端截图来源：[CC Switch 官方 4.0 发布说明](https://github.com/farion1231/cc-switch/tree/e4873bc8aa2555225d4867ec2f04b1290f1d21d9/assets/release-notes/v4.0.0)，按 MIT 许可使用；网站示意图依据 StoneAI 当前菜单与导入弹窗绘制。
