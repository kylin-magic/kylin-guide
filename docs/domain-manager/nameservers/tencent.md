---
prev:
  text: Change Nameservers (NS)
  link: /domain-manager/nameservers/
next:
  text: Verify the Switch
  link: /domain-manager/nameservers/verify
---

# Tencent Cloud (DNSPod)

::: info About UI labels
Consoles are redesigned from time to time, so button names may differ slightly from this guide. Just follow the flow: find the domain → open the DNS server settings → switch to custom → enter the NS → save. See [Things to watch](./#fill-tips).
:::

## 1. Log in to the console

Open the [Tencent Cloud domain console](https://console.cloud.tencent.com/domain) and log in with your Tencent Cloud account.

## 2. Find your domain

Find the domain in the **我的域名 (My Domains)** list and click **管理 (Manage)** on the right.

## 3. Change the DNS servers

1. In the domain details page, click **修改 (Modify)** (or **修改 DNS 服务器 / Modify DNS Servers**) next to **域名信息 / DNS 服务器 (Domain Info / DNS Servers)**. Take a screenshot of the current values first (usually `*.dnspod.net`).
2. Choose **自定义 DNS (Custom DNS)**.
3. Remove the existing entries and enter the new NS.
4. Click **提交 (Submit)** and complete the **SMS or email verification** when prompted.

::: tip Bulk changes
Tick several domains in **我的域名 (My Domains)** and use **更多操作 → 修改 DNS 服务器 (More → Modify DNS Servers)** to change them at once.
:::

::: warning Note
- The domain must have passed **real-name verification**, or it can't be changed.
- Once you switch to external DNS, records in **DNSPod** no longer take effect.
:::

When you're done, continue to [Verify the Switch](./verify). Having trouble? See the [FAQ](./faq).
