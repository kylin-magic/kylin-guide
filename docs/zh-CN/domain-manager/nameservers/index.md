# 修改 DNS 服务器（NS）

本节介绍如何在**域名注册商**的控制台修改域名的 **DNS 服务器（Nameserver，简称 NS）**，把域名解析交给你使用的 DNS 服务商（例如 Cloudflare、DNSPod、阿里云解析等）。

::: tip 什么是“修改 DNS 服务器”？
域名注册商负责“域名归属”，DNS 服务器负责“域名解析到哪里”。修改 NS 只是把**解析权**交给新的 DNS 服务商，域名本身仍然注册在原注册商，续费、过户等操作依旧在原注册商完成。
:::

## 选择你的注册商

域名在哪里注册，就到哪里修改 NS。不确定的话，可以在 [ICANN Lookup](https://lookup.icann.org) 查询域名，看 `Registrar` 字段。

### 国内注册商

| 注册商 | 官网 | 教程 |
| --- | --- | --- |
| GNAME | [gname.com](https://www.gname.com) | [查看](./gname) |
| 阿里云（万网） | [wanwang.aliyun.com](https://wanwang.aliyun.com) | [查看](./aliyun) |
| 腾讯云（DNSPod） | [cloud.tencent.com](https://cloud.tencent.com) | [查看](./tencent) |
| 西部数码 | [west.cn](https://www.west.cn) | [查看](./west) |

### 海外注册商

| 注册商 | 官网 | 教程 |
| --- | --- | --- |
| Namecheap | [namecheap.com](https://www.namecheap.com) | [查看](./namecheap) |
| GoDaddy | [godaddy.com](https://www.godaddy.com) | [查看](./godaddy) |
| NameSilo | [namesilo.com](https://www.namesilo.com) | [查看](./namesilo) |
| Porkbun | [porkbun.com](https://porkbun.com) | [查看](./porkbun) |
| Dynadot | [dynadot.com](https://www.dynadot.com) | [查看](./dynadot) |
| Spaceship | [spaceship.com](https://www.spaceship.com) | [查看](./spaceship) |

::: info 不在列表里？
各家注册商的操作思路都一样：**找到域名 → 打开 DNS 服务器 / Nameservers 设置 → 改为自定义 → 填入新 NS → 保存**。照着任意一篇教程的思路操作即可。
:::

## 准备工作

| 项目 | 说明 |
| --- | --- |
| 注册商账号 | 能正常登录，且域名在该账号下 |
| 新的 NS 地址 | 已从 DNS 服务商处拿到要填写的 NS，例如 Cloudflare 分配的两条 `*.ns.cloudflare.com` |
| 域名状态正常 | 域名未过期，没有处于 `clientHold` / `serverHold` 等暂停解析状态 |
| 实名认证（如需要） | `.cn`、`.中国` 等国内后缀需先完成实名认证，否则无法解析；部分国内注册商对所有后缀都要求实名 |
| 现有解析记录 | 如果网站 / 邮箱已在使用，**先截图或导出**当前的解析记录，并确认新 DNS 服务商中已配置好相同记录 |

::: warning 关闭 DNSSEC
如果你曾在注册商为该域名开启过 **DNSSEC**，请**先关闭 DNSSEC（删除 DS 记录）**，再修改 NS，否则切换后会因签名校验失败导致域名无法解析。
:::

## 填写要点（所有注册商通用） {#fill-tips}

- 以 DNS 服务商**你自己账号里显示的** NS 为准，不要照抄教程里的示例。
- 删除注册商原来的默认 NS，**只保留**新服务商的 NS，不要混用。
- 不要带 `http://`、末尾的 `.` 或空格，最好直接复制粘贴。
- 修改前**截图记录**原来的 NS，方便日后改回。

## 预计耗时

- 实际操作：约 5 分钟
- NS 生效：通常几分钟到数小时，最长可能需要 24–48 小时

改完后进入 [验证生效](./verify)。
