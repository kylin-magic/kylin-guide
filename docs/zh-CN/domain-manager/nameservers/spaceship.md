---
prev:
  text: 修改 DNS 服务器（NS）
  link: /zh-CN/domain-manager/nameservers/
next:
  text: 验证生效
  link: /zh-CN/domain-manager/nameservers/verify
---

# Spaceship

::: info 关于界面文字
控制台会不定期改版，按钮名称可能与下文略有出入。按照“找到域名 → 打开 DNS 服务器设置 → 改为自定义 → 填入 NS → 保存”的思路操作即可，填写要点见 [修改 DNS 服务器（NS）](./#fill-tips)。
:::

## 1. 登录控制台

打开 [www.spaceship.com](https://www.spaceship.com)，登录后进入 **Launchpad → Domain Manager**。

## 2. 找到域名

在域名列表中点击要修改的域名，进入域名详情页。

## 3. 修改 Nameservers

1. 找到 **Nameservers & DNS**（或 **Nameservers**）一栏，点击 **Change**，先截图记录当前的值（通常是 Spaceship 默认的 `*.spaceship.net`）。
2. 选择 **Custom nameservers**。
3. 删除原有地址，填入新的 NS。
4. 点击 **Save** 保存。

改完后进入 [验证生效](./verify)。遇到问题请看 [常见问题](./faq)。
