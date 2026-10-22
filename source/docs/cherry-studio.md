---
title: Cherry Studio 教程
description: 按 OpenAI 或 Anthropic 协议添加 StoneAI 服务商，在图形界面中开始聊天。
layout: page
permalink: /docs/cherry-studio.html
---

Cherry Studio 适合希望通过图形界面选择模型、直接聊天的用户。先准备已安装的客户端、[StoneAI](https://www.stoneai.fun) API Key，以及当前密钥可用的完整模型 ID。

没有密钥时，先按 [快速开始](/docs/quick-start.html) 创建，名称可以填写 `cherry-studio`。

## 1. 添加服务商

打开 Cherry Studio，进入「设置 → 模型服务商」，添加自定义服务商。不同版本的入口名称可能略有变化。

先按准备使用的接口选择类型：

| 接入方式 | 服务商类型 | API 地址 |
|---|---|---|
| OpenAI 兼容聊天接口 | `OpenAI` / `OpenAI Compatible` | `https://www.stoneai.fun/v1` |
| Claude Messages 接口 | `Anthropic` | `https://www.stoneai.fun` |

这里的类型决定客户端发送哪种请求，不能只改服务商名称来切换协议。使用 Claude 模型时可按 Anthropic 路径配置；其他模型也需确认 StoneAI 对应分组提供的接口支持情况。

## 2. 填写地址和 API Key

| 字段 | 填写内容 |
|---|---|
| 服务商名称 | `StoneAI`，也可按协议分别命名 |
| API Key | 完整的 StoneAI 密钥，不加 `Bearer` |
| API 地址 | 上表中与所选服务商类型对应的地址 |

如果客户端显示实际请求地址，核对其最终路径应为 `/v1/chat/completions` 或 `/v1/messages`。部分版本会自动补全 `/v1`，避免重复成 `/v1/v1`；不要直接把完整接口路径粘贴进 Base URL 输入框。

## 3. 添加模型并启用

1. 在刚创建的服务商中选择添加模型。
2. 将 StoneAI 控制台中的完整模型 ID 填入模型标识字段，保持大小写和字符一致。
3. 模型显示名称可以自定义，实际请求使用的是模型 ID。
4. 保存模型和服务商配置，并确认该服务商已启用。

客户端可以读取模型列表时，也要核对所选密钥的模型权限。列表加载成功只说明能获取列表，不代表每个模型的聊天请求都能成功。

## 4. 回到聊天页测试

在会话顶部选择 **StoneAI 服务商下的目标模型**，新建会话并发送：

```text
你好，请简短回复。
```

收到文本回复后，可在 StoneAI 控制台核对这次调用。测试请求按账户当前规则计费。

## 遇到问题时

| 现象 | 先检查什么 |
|---|---|
| API Key 无效 / 401 | 重新用「复制密钥」获取完整 Key；确认密钥已启用、未过期，输入框没有 `Bearer` 或空格 |
| 404 / 请求地址错误 | 核对服务商类型、Base URL 与最终路径，排除重复 `/v1` |
| 找不到模型 / 无权限 | 核对模型 ID、密钥分组与模型限制 |
| 配置保存了，但聊天仍用旧模型 | 回到会话顶部重新选择 StoneAI 下的模型，再新建会话 |
| 普通聊天成功，但图片或工具报错 | 确认该模型与接口是否支持相应能力；聊天成功不能证明所有功能都可用 |

需要进一步定位时，按所选协议完成 [API 测试](/docs/api-test.html)，再参照 [常见问题](/docs/faq.html) 处理。
