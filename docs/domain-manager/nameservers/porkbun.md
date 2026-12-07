---
prev:
  text: Change Nameservers (NS)
  link: /domain-manager/nameservers/
next:
  text: Verify the Switch
  link: /domain-manager/nameservers/verify
---

# Porkbun

::: info About UI labels
Consoles are redesigned from time to time, so button names may differ slightly from this guide. Just follow the flow: find the domain → open the DNS server settings → switch to custom → enter the NS → save. See [Things to watch](./#fill-tips).
:::

## 1. Log in to the console

Go to [porkbun.com](https://porkbun.com), log in and open **Account → Domain Management**.

## 2. Find your domain

Find the domain in the list and click **Details** on its row to expand it.

## 3. Change the nameservers

1. Find **Authoritative Nameservers** and click **edit** (the pencil icon) on the right. Take a screenshot of the current values first (usually `*.porkbun.com`).
2. Clear the existing entries and enter the new NS, **one per line**.
3. Click **Submit** to save.

When you're done, continue to [Verify the Switch](./verify). Having trouble? See the [FAQ](./faq).
