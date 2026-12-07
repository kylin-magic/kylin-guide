---
prev:
  text: 修改 DNS 服务器（NS）
  link: /zh-CN/domain-manager/nameservers/
next:
  text: 验证生效
  link: /zh-CN/domain-manager/nameservers/verify
---

# 西部数码

::: info 关于界面文字
控制台会不定期改版，按钮名称可能与下文略有出入。按照“找到域名 → 打开 DNS 服务器设置 → 改为自定义 → 填入 NS → 保存”的思路操作即可，填写要点见 [修改 DNS 服务器（NS）](./#fill-tips)。
:::

## 1. 登录管理中心

打开 [www.west.cn](https://www.west.cn)，登录后进入 **管理中心**。

## 2. 找到域名

在左侧菜单进入 **域名管理 → 我的域名**，找到要修改的域名，点击右侧的 **管理**。

## 3. 修改 DNS 服务器

1. 在域名管理页面中找到 **修改 DNS / DNS 服务器** 选项，先截图记录当前的值（通常是 `*.myhostadmin.net`）。
2. 选择 **自定义 DNS**。
3. 删除原有地址，填入新的 NS。
4. 点击 **确定修改**，按提示完成验证。

::: warning 注意
域名需已完成**实名认证**，否则无法修改。
:::

改完后进入 [验证生效](./verify)。遇到问题请看 [常见问题](./faq)。
