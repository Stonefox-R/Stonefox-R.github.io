---
title: OpenClaw 教程
layout: page
permalink: /docs/openclaw.html
---

# OpenClaw 教程

OpenClaw 可以连接多个模型和代理工具。配置 StoneAI 后，可以在 OpenClaw 中调用 StoneAI 提供的模型。

## 准备工作

请先准备：

| 项目 | 说明 |
|---|---|
| StoneAI 账号 | 打开 `https://www.stoneai.fun` 登录 |
| API Key | 在 StoneAI 控制台创建 |
| OpenClaw | 已安装到本机 |

## 1. 创建 OpenClaw 专用 API Key

打开：

```text
https://www.stoneai.fun
```

登录后创建新的 API Key。

建议名称：

```text
openclaw
```

复制 API Key。

## 2. 安装 OpenClaw

如果你还没有安装，可以执行：

```bash
npm install -g openclaw@latest
```

初始化：

```bash
openclaw onboard --install-daemon
```

## 3. 找到配置文件

| 系统 | 配置文件 |
|---|---|
| macOS / Linux | `~/.openclaw/openclaw.json` |
| Windows | `%USERPROFILE%\.openclaw\openclaw.json` |

如果文件不存在，可以先启动一次 OpenClaw，让它自动生成。

## 4. 配置 StoneAI

下面是一个示例配置。

请把 `这里填你的 StoneAI API Key` 换成你的真实 API Key。

```json
{
  "agents": {
    "defaults": {
      "model": {
        "primary": "stoneai-openai/gpt-5.2"
      }
    }
  },
  "models": {
    "mode": "merge",
    "providers": {
      "stoneai-openai": {
        "baseUrl": "https://www.stoneai.fun/v1",
        "apiKey": "这里填你的 StoneAI API Key",
        "api": "openai-completions",
        "headers": {
          "Authorization": "Bearer 这里填你的 StoneAI API Key"
        },
        "models": [
          {
            "id": "gpt-5.2",
            "name": "gpt-5.2"
          }
        ]
      }
    }
  }
}
```

如果你想使用其他模型，请把配置中的 `gpt-5.2` 改成 StoneAI 控制台展示的模型名称。

## 5. 重启 OpenClaw

执行：

```bash
openclaw gateway restart
```

然后打开：

```bash
openclaw tui
```

发送测试消息：

```text
你好，请介绍一下你自己。
```

如果能正常回复，说明配置成功。

## 常见错误

### 模型名称错误

请确认配置中的模型名称和 StoneAI 控制台展示的名称完全一致。

### API Key 无效

请检查 `apiKey` 和 `Authorization` 中的 API Key 是否一致。

### 连接失败

请确认 `baseUrl` 是：

```text
https://www.stoneai.fun/v1
```
