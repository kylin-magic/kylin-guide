---
prev:
  text: 修改 DNS 服务器（NS）
  link: /zh-CN/domain-manager/nameservers/
next:
  text: 验证生效
  link: /zh-CN/domain-manager/nameservers/verify
---

# Porkbun

::: info 关于界面文字
控制台会不定期改版，按钮名称可能与下文略有出入。按照“找到域名 → 打开 DNS 服务器设置 → 改为自定义 → 填入 NS → 保存”的思路操作即可，填写要点见 [修改 DNS 服务器（NS）](./#fill-tips)。
:::

## 1. 登录控制台

打开 [porkbun.com](https://porkbun.com)，登录后进入 **Account → Domain Management**。

## 2. 找到域名

在域名列表中找到要修改的域名，点击域名行的 **Details** 展开详情。

## 3. 修改 Nameservers

1. 找到 **Authoritative Nameservers** 一栏，点击右侧的 **edit**（铅笔图标），先截图记录当前的值（通常是 `*.porkbun.com`）。
2. 清空原有内容，**每行填一条**新的 NS。
3. 点击 **Submit** 保存。

改完后进入 [验证生效](./verify)。遇到问题请看 [常见问题](./faq)。
