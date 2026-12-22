---
title: "开站记：一个免费域名，和一次 DNS 迁移"
description: "samdigitalgarden.com 是怎么来的：免费领域名、把 DNS 交给 Cloudflare、邮箱记录一条不落。数字花园的第一天。"
date: 2026-12-22
stage: growing
tags: ["服务器折腾", "域名", "Cloudflare"]
---

今天把这座数字花园的地基打好了。记录一下全过程，以后回头看应该挺有意思。

## 域名是免费领的

`samdigitalgarden.com` 来自 Northwest Registered Agent 的免费域名活动：第一个域名免费（价值上限 25 美元），只要域名一直留在 Northwest，每年续费也由它承担，还包含 WHOIS 隐私保护。

几个关键点：

- 只有第一个域名免费，第二个开始正常付费
- 领完要在 3 天内完成邮箱验证，否则域名可能被停用
- 域名一旦转出 Northwest，免费续费就没了，所以注册关系长期不动

名字挑了很久，最后选了 digital garden。个人站、笔记、项目往里放都成立，越用越有味道。

## DNS 交给 Cloudflare 管

注册留在 Northwest，但 DNS 的指挥权交给了 Cloudflare：

1. 在 Cloudflare 用 Connect your domain 添加站点，选 Free 套餐
2. Cloudflare 自动扫描并导入现有 DNS 记录
3. 核对导入的记录：邮箱的 MX、SPF、DMARC 一条都不能漏，漏了邮箱就断了
4. 回 Northwest 把两条 NS 记录换成 Cloudflare 分配的那两条，旧的一条不留
5. 等传播完成，注册局那边几分钟就更新了，全球解析器陆续跟上

切换前确认了 DNSSEC 是关着的，省掉一个大坑。根域名没有 A 记录是正常的，网站还没上线时不需要硬编一个。

## 现在的分工

- **注册**：Northwest，免费续费的根基，不动
- **DNS**：Cloudflare，以后加子域名、绑托管都在这里
- **主页**：Cloudflare Pages，静态站，免费、不用备案
- **服务器**：以后单独配一个子域名解析过去，和主页互不干扰

花园今天正式开张。接下来慢慢种。
