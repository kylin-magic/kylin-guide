---
prev:
  text: 修改 DNS 服务器（NS）
  link: /zh-CN/domain-manager/nameservers/
next:
  text: 验证生效
  link: /zh-CN/domain-manager/nameservers/verify
---

# NameSilo

::: info 关于界面文字
控制台会不定期改版，按钮名称可能与下文略有出入。按照“找到域名 → 打开 DNS 服务器设置 → 改为自定义 → 填入 NS → 保存”的思路操作即可，填写要点见 [修改 DNS 服务器（NS）](./#fill-tips)。
:::

## 1. 登录控制台

打开 [www.namesilo.com](https://www.namesilo.com)，登录后进入 **Account → Domain Manager**。

## 2. 找到域名

在域名列表中点击要修改的域名名称，进入 **Domain Console**。

## 3. 修改 NameServers

1. 在 **NameServers** 一栏点击 **Change**，先截图记录当前的值（通常是 `*.dnsowl.com`）。
2. 删除原有地址，在 **NameServer 1**、**NameServer 2** 中填入新的 NS，其余留空。
3. 点击 **SUBMIT** 保存。

::: tip 批量修改
在 **Domain Manager** 列表中勾选多个域名，点击上方工具栏的 **Change Nameservers** 图标可一次修改多个域名。
:::

改完后进入 [验证生效](./verify)。遇到问题请看 [常见问题](./faq)。
