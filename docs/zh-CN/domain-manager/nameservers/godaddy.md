---
prev:
  text: 修改 DNS 服务器（NS）
  link: /zh-CN/domain-manager/nameservers/
next:
  text: 验证生效
  link: /zh-CN/domain-manager/nameservers/verify
---

# GoDaddy

::: info 关于界面文字
控制台会不定期改版，按钮名称可能与下文略有出入。按照“找到域名 → 打开 DNS 服务器设置 → 改为自定义 → 填入 NS → 保存”的思路操作即可，填写要点见 [修改 DNS 服务器（NS）](./#fill-tips)。
:::

## 1. 登录控制台

打开 [www.godaddy.com](https://www.godaddy.com)，登录后进入 **我的产品 / Domain Portfolio（域名组合）**。

## 2. 找到域名

在域名列表中点击要修改的域名，进入域名设置页。

## 3. 修改 Nameservers

1. 切换到 **DNS** 标签页，再切换到 **Nameservers（域名服务器）** 子标签，先截图记录当前的值（通常是 `*.domaincontrol.com`）。
2. 点击 **Change Nameservers（更改域名服务器）**。
3. 选择 **I'll use my own nameservers（我将使用自己的域名服务器）**。
4. 删除原有地址，填入新的 NS，不够的话点击 **Add Nameserver** 增加一行。
5. 点击 **Save（保存）**，在弹出的确认框中点击 **Continue（继续）**。

::: warning 注意
如果域名开启了 GoDaddy 的 **Domain Protection（域名保护）**，修改时可能需要额外的两步验证。
:::

改完后进入 [验证生效](./verify)。遇到问题请看 [常见问题](./faq)。
