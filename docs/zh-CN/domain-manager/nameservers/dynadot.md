---
prev:
  text: 修改 DNS 服务器（NS）
  link: /zh-CN/domain-manager/nameservers/
next:
  text: 验证生效
  link: /zh-CN/domain-manager/nameservers/verify
---

# Dynadot

::: info 关于界面文字
控制台会不定期改版，按钮名称可能与下文略有出入。按照“找到域名 → 打开 DNS 服务器设置 → 改为自定义 → 填入 NS → 保存”的思路操作即可，填写要点见 [修改 DNS 服务器（NS）](./#fill-tips)。
:::

## 1. 登录控制台

打开 [www.dynadot.com](https://www.dynadot.com)，登录后进入 **My Info → My Domains → Manage Domains**。

## 2. 找到域名

在域名列表中点击要修改的域名名称，进入域名设置页。

## 3. 修改 Name Servers

1. 找到 **DNS Settings** 一栏，点击进入，先截图记录当前的设置（通常是 **Dynadot DNS**）。
2. 在下拉菜单中选择 **Name Servers**。
3. 在输入框中填入新的 NS。
4. 点击 **Save DNS Settings** 保存。

改完后进入 [验证生效](./verify)。遇到问题请看 [常见问题](./faq)。
