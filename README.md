# StoneAI 文档

StoneAI 中转站使用文档，基于 Hexo 7 和本地 `stoneai` 主题。首页优先推荐 CC Switch，视觉沿用 `new-api-stone` 主页的暖米色、森林绿、珊瑚色、衬线标题与山景。

## 本地运行

```bash
npm ci
npm run server
```

默认访问 `http://localhost:4000`。需要其他端口时直接运行 `npx hexo server --host 127.0.0.1 --port 4016`。

```bash
npm run build
npm test
npm run build:github
```

`public/` 是生成结果；普通构建和 GitHub Pages 均使用 `stoneai` 主题。构建脚本先清理 Hexo 缓存，避免切换域名或子目录后残留旧链接。发布时使用当前构建的 `public/`，旧的 `public-icarus/` 是历史主题预览。构建并不会自动发布。

## 编辑入口

- `source/docs/*.md`：9 篇教程正文与页面 description，保留现有 permalink。
- `themes/stoneai/layout/home.ejs`：首页推荐流程和工具入口；第一推荐为 CC Switch。
- `themes/stoneai/_config.yml`：官网地址、分组导航。
- `themes/stoneai/source/css/style.css`：共享视觉变量、阅读布局、响应式和深色主题。
- `themes/stoneai/source/js/site.js`：搜索、复制、主题切换及移动端导航。
- `themes/stoneai/scripts/search.js`：随构建生成 `search.json`，搜索无需外部服务。

页面标题由模板生成，Markdown 正文从介绍和二级标题开始。模型示例使用占位符，读者应填写当前密钥有权限使用的模型 ID。不要在文档中填写真实密钥。

## 内容校准

2026-10-22 参考 [AiXor 文档](https://docs.aixor.cc/) 的操作指南与客户端教程，重新组织为安装、配置、启用、验证和排错，并根据 StoneAI 当前源码核对界面名称。参考页面：

- [Claude Code](https://docs.aixor.cc/8336478m0)、[Codex](https://docs.aixor.cc/8336499m0)、[VS Code](https://docs.aixor.cc/8336501m0)
- [Cherry Studio](https://docs.aixor.cc/8336519m0)、[OpenClaw](https://docs.aixor.cc/8342979m0)、[常见问题](https://docs.aixor.cc/8395137m0)
- 疑难问题：[Codex](https://docs.aixor.cc/8635102m0)、[Claude Code](https://docs.aixor.cc/8635106m0)、[OpenClaw](https://docs.aixor.cc/8635192m0)、[API](https://docs.aixor.cc/8635105m0)

客户端版本相关内容同时参考文中链接的 Claude Code 和 OpenClaw 官方文档。OpenAI 官方页面本次访问受限；Codex 最小 TOML 配置由本机 0.163.0 的只读命令确认能解析。未发送真实模型请求，不将配置解析或示例语法检查视为 API 可用性验证。

## 验证范围

`npm test` 检查 CC Switch 首推、9 篇页面结构、站内链接与锚点、静态资源、导航、搜索成功与失败路径、代码复制、主题状态和移动导航逻辑。交互测试使用 jsdom，不验证浏览器像素布局；完成视觉调整后应在浏览器中检查桌面与手机尺寸。

## 素材

`source/img/home/` 的山景复用本地 `new-api-stone/web/public/home/aster/` 的现有素材。导航栏使用带红色「ai」后缀的宽版 `stoneai-logo.png`，浏览器图标使用方形 `stoneai-icon.png`，均来自 `new-api-stone/web/public/brand/` 并保存到 `source/img/`。Lora 字体来自该项目的 `@fontsource-variable/lora`，许可证随站点保留在 `source/fonts/Lora-OFL.txt`。中文字体使用系统衬线回退，站点不依赖外部字体服务。

CC Switch 教程中的客户端截图取自 [CC Switch 官方 4.0 发布素材](https://github.com/farion1231/cc-switch/tree/e4873bc8aa2555225d4867ec2f04b1290f1d21d9/assets/release-notes/v4.0.0) 的 `apps-zh.png` 和 `main-zh.png`，经缩放、裁剪和编号后保存为 `source/img/cc-switch/*.webp`；MIT 许可证保留在同目录。`ccswitch-api-key-menu.svg` 和 `ccswitch-fill-dialog.svg` 是网站操作示意图，依据 `new-api-stone` 的密钥菜单及导入弹窗绘制，使用演示数据与模型占位符。更新截图时同步核对对应步骤、图注及尺寸，并保持截图与示意图的标注区别。

正文使用 `{% guide_figure /img/example.webp 1200 800 "替代文本" "图注" %}` 将配图放在对应步骤下方；前两个数字为原图宽高，点击图片可打开原图。渲染由 `themes/stoneai/scripts/guide-figure.js` 提供，图片链接会适配站点根目录。
