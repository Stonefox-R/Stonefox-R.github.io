---
title: OpenClaw 教程
description: 在 OpenClaw 中添加 StoneAI provider，配置后台服务密钥并验证默认模型。
layout: page
permalink: /docs/openclaw.html
---

这篇教程把 StoneAI 添加为 OpenClaw 的自定义模型服务。先让 OpenClaw 的 Gateway 和控制界面正常运行，再配置模型，便于区分本地服务问题和 API 接入问题。

请先在 [StoneAI](https://www.stoneai.fun) 创建 API Key，并选择支持 OpenAI 兼容聊天接口的模型。下面使用 `openai-completions` 协议，不代表所有模型都支持这种接口。

## 1. 安装并确认 OpenClaw 运行

按 [OpenClaw 官方入门说明](https://docs.openclaw.ai/start/getting-started) 完成对应系统的安装与引导。Node.js 要求和引导选项随版本变化，请以该页为准。

macOS / Linux 可使用官方安装器：

```bash
curl -fsSL https://openclaw.ai/install.sh | bash
```

Windows PowerShell：

```powershell
iwr -useb https://openclaw.ai/install.ps1 | iex
```

如果引导要求选择模型服务，选择自定义 provider，按下文填写 StoneAI 地址、密钥、协议和模型。已有安装的用户直接继续配置，无需重新运行安装器。

安装完成后检查版本与 Gateway 状态：

```bash
openclaw --version
openclaw gateway status
```

打开本地控制界面：

```bash
openclaw dashboard
```

如果 Gateway 尚未启动，先按官方引导完成服务设置。能打开控制界面只说明本地服务运行正常，还需要完成后面的模型调用验证；此时不必先配置消息渠道。

## 2. 找到配置目录

| 运行环境 | 默认配置文件 | 密钥变量文件 |
|---|---|---|
| macOS / Linux / WSL | `~/.openclaw/openclaw.json` | `~/.openclaw/.env` |
| Windows 原生环境 | `%USERPROFILE%\.openclaw\openclaw.json` | `%USERPROFILE%\.openclaw\.env` |

配置应放在 **Gateway 实际运行的那台机器和用户目录**。如果使用了自定义状态目录或配置路径，以实际启动设置为准。

先备份已有 `openclaw.json`。下面是要合并的字段，不要覆盖已有的 Gateway、渠道或 agent 配置。

## 3. 保存密钥变量

在 OpenClaw 自己的 `.env` 文件中添加以下一行，替换占位符；已有其他变量时保留它们：

```dotenv
STONEAI_API_KEY=YOUR_API_KEY
```

后面的配置会通过 `${STONEAI_API_KEY}` 读取它。密钥不需要再额外写入 `Authorization` 请求头。

> 只在当前终端设置变量，后台 Gateway 不一定能读到。全局 `~/.openclaw/.env` 是 OpenClaw 官方推荐的密钥来源之一；如果服务本身已设置同名变量，还需检查其优先级。不要把该文件放进项目仓库。

## 4. 添加 provider 与默认模型

把示例中两处 `YOUR_MODEL_ID` 都换成同一个、当前密钥可用的模型 ID：

```json
{
  "models": {
    "mode": "merge",
    "providers": {
      "stoneai": {
        "baseUrl": "https://www.stoneai.fun/v1",
        "apiKey": "${STONEAI_API_KEY}",
        "api": "openai-completions",
        "models": [
          {
            "id": "YOUR_MODEL_ID",
            "name": "StoneAI 默认模型"
          }
        ]
      }
    }
  },
  "agents": {
    "defaults": {
      "model": {
        "primary": "stoneai/YOUR_MODEL_ID"
      }
    }
  }
}
```

| 配置项 | 需要保持的关系 |
|---|---|
| `models.providers.stoneai` | 自定义 provider 的 ID 是 `stoneai` |
| `baseUrl` | 使用 `https://www.stoneai.fun/v1` |
| `api` | 与模型支持的协议匹配；本例是 OpenAI 兼容聊天接口 |
| `models[].id` | 填写实际请求使用的模型 ID，`name` 只是显示名称 |
| `primary` | 格式为 `provider/模型ID`，前缀和模型必须与上方声明一致 |

新增 provider 不会自动切换默认模型，因此 `primary` 也需要修改。若已有 agent 单独指定模型，该设置也可能覆盖默认值。

## 5. 重启并验证

保存配置和 `.env` 后执行：

```bash
openclaw gateway restart
openclaw gateway status
openclaw dashboard
```

在控制界面中新建会话，确认使用 `stoneai/` 下的目标模型，再发送「你好，请简短回复」。收到回复后，在 StoneAI 控制台核对调用记录。

## 遇到问题时

| 现象 | 处理方法 |
|---|---|
| 提示缺少 `STONEAI_API_KEY` | 检查 `.env` 的位置、变量名与服务运行用户，再重启 Gateway |
| 找不到 `stoneai/…` 模型 | 核对 provider 名称、`models[].id` 与 `primary` 的后半段是否一致 |
| 401 / 无权限 | 检查密钥状态、分组和模型限制；排除服务中残留的旧密钥变量 |
| 404 / 路径错误 | 核对 `/v1` 前缀，以及 `api` 是否为目标模型支持的接口类型 |
| 已改默认模型，但旧会话仍用其他模型 | 检查会话选择和 agent 单独配置，再新建会话验证 |
| 上下文超限 | 先新建会话或按客户端提示压缩；不要随意把模型上下文上限改成更大的数字 |

配置字段可查阅 [官方自定义 provider 文档](https://docs.openclaw.ai/concepts/model-providers/custom-providers) 和 [环境变量说明](https://docs.openclaw.ai/help/environment)。接口仍失败时，继续阅读 [API 测试教程](/docs/api-test.html)。
