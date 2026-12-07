---
prev:
  text: Change Nameservers (NS)
  link: /domain-manager/nameservers/
next:
  text: Verify the Switch
  link: /domain-manager/nameservers/verify
---

# West.cn

::: info About UI labels
Consoles are redesigned from time to time, so button names may differ slightly from this guide. Just follow the flow: find the domain → open the DNS server settings → switch to custom → enter the NS → save. See [Things to watch](./#fill-tips).
:::

## 1. Log in to the management center

Go to [www.west.cn](https://www.west.cn), log in and open the **管理中心 (Management Center)**.

## 2. Find your domain

In the left menu go to **域名管理 → 我的域名 (Domains → My Domains)**, find the domain and click **管理 (Manage)** on the right.

## 3. Change the DNS servers

1. On the domain management page, find **修改 DNS / DNS 服务器 (Modify DNS / DNS Servers)**. Take a screenshot of the current values first (usually `*.myhostadmin.net`).
2. Choose **自定义 DNS (Custom DNS)**.
3. Remove the existing entries and enter the new NS.
4. Click **确定修改 (Confirm)** and complete the verification when prompted.

::: warning Note
The domain must have passed **real-name verification**, or it can't be changed.
:::

When you're done, continue to [Verify the Switch](./verify). Having trouble? See the [FAQ](./faq).
