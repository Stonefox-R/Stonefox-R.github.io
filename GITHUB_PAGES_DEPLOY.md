# GitHub Pages 免费部署说明

本文档站可以免费部署到 GitHub Pages，访问地址通常是：

```text
https://你的GitHub用户名.github.io
```

## 1. 修改站点地址

打开 `_config.github-pages.yml`，把：

```yaml
url: https://YOUR_GITHUB_USERNAME.github.io
```

改成你的 GitHub Pages 地址，例如：

```yaml
url: https://stoneai.github.io
```

如果仓库不是 `用户名.github.io`，而是普通项目仓库，例如 `stoneai-docs`，则地址通常是：

```text
https://你的GitHub用户名.github.io/stoneai-docs/
```

这时需要同时修改：

```yaml
url: https://你的GitHub用户名.github.io/stoneai-docs
root: /stoneai-docs/
```

## 2. 创建 GitHub 仓库

如果想使用 `https://用户名.github.io`，仓库名必须是：

```text
用户名.github.io
```

例如你的 GitHub 用户名是 `stoneai`，仓库名就是：

```text
stoneai.github.io
```

## 3. 推送代码

在当前目录执行：

```bash
git init
git add .
git commit -m "Deploy StoneAI docs"
git branch -M main
git remote add origin git@github.com:你的GitHub用户名/你的GitHub用户名.github.io.git
git push -u origin main
```

## 4. 开启 GitHub Pages

进入 GitHub 仓库：

1. 打开 `Settings`。
2. 打开 `Pages`。
3. `Source` 选择 `GitHub Actions`。
4. 等待 Actions 执行完成。

部署完成后，访问：

```text
https://你的GitHub用户名.github.io
```

## 本地构建检查

```bash
npm run build:github
```

生成结果在 `public/` 目录。
