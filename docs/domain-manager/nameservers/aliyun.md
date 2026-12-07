---
prev:
  text: Change Nameservers (NS)
  link: /domain-manager/nameservers/
next:
  text: Verify the Switch
  link: /domain-manager/nameservers/verify
---

# Alibaba Cloud (Wanwang)

::: info About UI labels
Consoles are redesigned from time to time, so button names may differ slightly from this guide. Just follow the flow: find the domain → open the DNS server settings → switch to custom → enter the NS → save. See [Things to watch](./#fill-tips).
:::

## 1. Log in to the console

Open the [Alibaba Cloud domain console](https://dc.console.aliyun.com) and log in with your Alibaba Cloud account.

## 2. Find your domain

In the left menu go to **域名列表 (Domain List)**, find the domain and click **管理 (Manage)** on the right.

## 3. Change the DNS servers

1. In the domain details page, click **DNS 修改 (Modify DNS)** in the left menu. Take a screenshot of the current DNS servers first (usually `*.hichina.com` or `*.alidns.com`).
2. Click **修改 DNS 服务器 (Modify DNS Servers)**.
3. Remove the existing entries and enter the new NS (e.g. the two assigned by Cloudflare).
4. Click **确定 (OK)** and complete the **SMS code** verification when prompted.

::: tip Bulk changes
Tick several domains in **域名列表 (Domain List)** and use **批量操作 → 修改 DNS (Bulk Actions → Modify DNS)** to change them at once.
:::

::: warning Note
- The domain must have passed **real-name verification**, or it can't be changed.
- Once you switch to external DNS, records in **Alibaba Cloud DNS** no longer take effect.
:::

When you're done, continue to [Verify the Switch](./verify). Having trouble? See the [FAQ](./faq).
