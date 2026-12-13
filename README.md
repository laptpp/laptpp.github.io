# laptpp 的个人博客

一个记录学习笔记与生活感想的个人博客。

## 访问博客

直接在浏览器打开：**<https://laptpp.github.io>**

手机、电脑均可访问，无需安装任何东西。

## 如何评论和点赞

1. 打开任意一篇文章（或"关于"页面），滚动到页面底部，可以看到评论区。
2. 点击 **"使用 GitHub 登录"**，用你的 GitHub 账号授权登录（没有账号可在 [github.com](https://github.com) 免费注册）。
3. 登录后即可在评论框留言；点击评论区上方的表情按钮，选一个 👍 或 ❤️ 就是点赞。

评论和点赞由 [giscus](https://giscus.app) 提供，数据保存在本仓库的 [Discussions](https://github.com/laptpp/laptpp.github.io/discussions) 中，公开可见。

## 这个网站是怎么搭建的

| 部分 | 使用的技术 |
| --- | --- |
| 网站框架 | [Hexo](https://hexo.io) —— 静态博客生成器，把 Markdown 文章变成网页 |
| 页面主题 | [Fluid](https://github.com/fluid-dev/hexo-theme-fluid) —— 简洁的 Material Design 风格主题 |
| 托管服务 | GitHub Pages —— 免费托管静态网页 |
| 自动部署 | GitHub Actions —— 每次推送源码后自动构建并发布 |
| 评论 / 点赞 | giscus —— 基于 GitHub Discussions，用 GitHub 账号登录 |

写文章只需在 `source/_posts/` 下新建一个 Markdown 文件，推送到本仓库后，网站会在几分钟内自动更新。

## 目录结构简介

```
├── _config.yml        # 网站与主题配置（标题、背景图、评论等）
├── source/
│   ├── _posts/        # 博客文章（Markdown）
│   ├── about/         # "关于"页面
│   └── img/           # 图片资源
├── themes/Fluid/      # Fluid 主题（git 子模块）
└── .github/workflows/ # 自动构建部署脚本
```

## 联系我

- GitHub：[@laptpp](https://github.com/laptpp)
- 邮箱：linziyang20051@outlook.com