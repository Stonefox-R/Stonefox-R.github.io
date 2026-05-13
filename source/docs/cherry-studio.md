---
title: Cherry Studio 教程
layout: page
permalink: /docs/cherry-studio.html
---

# Cherry Studio 教程

Cherry Studio 是一个图形化 AI 聊天客户端。它适合不想写命令、只想打开软件直接聊天的用户。

## 准备工作

请先准备：

| 项目 | 说明 |
|---|---|
| Cherry Studio | 已安装在电脑上 |
| StoneAI 账号 | 打开 `https://www.stoneai.fun` 登录 |
| API Key | 在 StoneAI 控制台创建 |

## 1. 创建 Cherry Studio 专用 API Key

打开：

```text
https://www.stoneai.fun
```

登录后进入控制台，创建一个新的 API Key。

建议名称：

```text
cherry-studio
```

创建后复制 API Key。

## 2. 打开 Cherry Studio 设置

打开 Cherry Studio。

进入：

```text
设置 -> 模型服务商
```

点击添加新的服务商。

## 3. 选择服务商类型

服务商类型选择：

```text
OpenAI
```

或：

```text
OpenAI Compatible
```

不同版本的 Cherry Studio 名称可能略有不同，只要是 OpenAI 兼容类型即可。

## 4. 填写 StoneAI 配置

按下面填写：

| 字段 | 填写内容 |
|---|---|
| 名称 | `StoneAI` |
| API Key | 你的 StoneAI API Key |
| API 地址 | `https://www.stoneai.fun/v1` |

注意 API 地址最后有 `/v1`。

## 5. 添加模型

在服务商配置中添加模型名称。

常见写法：

```text
gpt-5.2
```

或填写你在 StoneAI 控制台中看到的模型名称。

模型名称必须完全一致，不能多空格，也不能少字符。

## 6. 启用服务商

保存配置后，确认 StoneAI 服务商已经启用。

然后回到聊天页面，选择 StoneAI 下的模型。

## 7. 测试

发送：

```text
你好，请用一句话介绍你自己。
```

如果能正常回复，说明 Cherry Studio 配置成功。

## 常见错误

### API Key 无效

请重新复制 StoneAI API Key，并确认没有多余空格。

### 请求地址错误

Cherry Studio 应填写：

```text
https://www.stoneai.fun/v1
```

不要只填：

```text
https://www.stoneai.fun
```

### 找不到模型

请确认模型名称和 StoneAI 控制台展示的名称完全一致。
