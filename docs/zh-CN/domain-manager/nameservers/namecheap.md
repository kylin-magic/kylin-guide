---
prev:
  text: 修改 DNS 服务器（NS）
  link: /zh-CN/domain-manager/nameservers/
next:
  text: 验证生效
  link: /zh-CN/domain-manager/nameservers/verify
---

# Namecheap

::: info 关于界面文字
控制台会不定期改版，按钮名称可能与下文略有出入。按照“找到域名 → 打开 DNS 服务器设置 → 改为自定义 → 填入 NS → 保存”的思路操作即可，填写要点见 [修改 DNS 服务器（NS）](./#fill-tips)。
:::

## 1. 登录控制台

打开 [www.namecheap.com](https://www.namecheap.com)，点击右上角 **Sign In** 登录，进入 **Dashboard**。

## 2. 找到域名

在左侧菜单进入 **Domain List**，找到要修改的域名，点击右侧的 **MANAGE**。

## 3. 修改 Nameservers

1. 在 **Domain** 标签页找到 **NAMESERVERS** 一栏，先截图记录当前的选项（通常是 **Namecheap BasicDNS**）。
2. 在下拉菜单中选择 **Custom DNS**。
3. 在输入框中填入新的 NS，不够的话点击 **ADD NAMESERVER** 增加一行。
4. 点击右侧的 **✔（绿色对勾）** 保存。

改完后进入 [验证生效](./verify)。遇到问题请看 [常见问题](./faq)。
