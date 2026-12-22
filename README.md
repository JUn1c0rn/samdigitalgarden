# Sam's Digital Garden

Sam 的公开个人站：AI 与服务器折腾者的数字花园。Astro 静态生成，部署到 Cloudflare Pages。

- 线上域名：https://samdigitalgarden.com（域名注册在 Northwest，DNS 在 Cloudflare）
- 风格：米白 + 墨绿，极简花园风；秘书凛负责导览与更新日志

## 本地开发

需要 Node.js 20+。

```bash
npm install
npm run dev      # 本地预览，默认 http://localhost:4321
npm run build    # 构建到 dist/
npm run preview  # 预览构建结果
```

## 写笔记

在 `src/content/notes/` 下新建 Markdown 文件，frontmatter 格式：

```markdown
---
title: "笔记标题"
description: "一句话摘要，会出现在列表和 RSS 里"
date: 2026-12-22
stage: seedling   # seedling 刚种下 / growing 正在生长 / evergreen 长成
tags: ["AI观察"]
---

正文……
```

文件名就是 URL：`src/content/notes/my-note.md` → `/notes/my-note/`。

## 目录结构

```
src/
  content/notes/     笔记（Markdown）
  content.config.ts  笔记字段定义
  layouts/Base.astro 全站布局（导航、页脚、SEO/OG）
  pages/             主页 / notes / projects / playground / about / now / 404 / rss.xml
  styles/global.css  全站样式
public/
  assets/            秘书凛形象图
  favicon.svg
  robots.txt
```

## 部署到 Cloudflare Pages（待执行清单）

1. 把本仓库推到 GitHub（JUn1c0rn 名下新建仓库）。
2. Cloudflare 控制台 → Workers & Pages → Create → Pages → Connect to Git，选该仓库。
3. 构建设置：Framework preset 选 Astro；Build command `npm run build`；Build output directory `dist`。
4. 部署成功后，在 Pages 项目的 Custom domains 里添加 `samdigitalgarden.com` 和 `www.samdigitalgarden.com`。
5. DNS 变更（在 Cloudflare 的 DNS 记录页操作）：
   - 删除 Northwest 默认的 `www` A 记录和 `*` 通配 A 记录（都指向 66.223.49.89），Pages 绑定自定义域名时会自动创建所需记录。
   - **保留**邮箱三条：MX（mailserver.businessidentity.llc）、根域名 SPF TXT、`_dmarc` TXT，动了邮箱会断。
   - 两条 `_acme-challenge` TXT 可留可删，不影响。
6. www 跳转根域名（或反之）在 Cloudflare 的 Redirect Rules 里配一条。
7. 等证书签发完成，访问 https://samdigitalgarden.com 验证。

注意：域名注册不要转出 Northwest，否则免费续费失效；改 DNS 不影响注册关系。

## TODO

- 干瞪眼游戏本体上线到 /playground（注意 Pages 单文件大小上限，角色视频可能要放 R2 或压缩）
- 笔记站内搜索（如 Pagefind）
- 大模型观察笔记补入阶段性结论
