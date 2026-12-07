---
prev:
  text: Change Nameservers (NS)
  link: /domain-manager/nameservers/
next:
  text: Verify the Switch
  link: /domain-manager/nameservers/verify
---

# GoDaddy

::: info About UI labels
Consoles are redesigned from time to time, so button names may differ slightly from this guide. Just follow the flow: find the domain → open the DNS server settings → switch to custom → enter the NS → save. See [Things to watch](./#fill-tips).
:::

## 1. Log in to the console

Go to [www.godaddy.com](https://www.godaddy.com), log in and open **My Products / Domain Portfolio**.

## 2. Find your domain

Click the domain in the list to open its settings.

## 3. Change the nameservers

1. Switch to the **DNS** tab, then the **Nameservers** sub-tab. Take a screenshot of the current values first (usually `*.domaincontrol.com`).
2. Click **Change Nameservers**.
3. Choose **I'll use my own nameservers**.
4. Remove the existing entries and enter the new NS; click **Add Nameserver** if you need another row.
5. Click **Save**, then **Continue** in the confirmation dialog.

::: warning Note
If **Domain Protection** is enabled on the domain, GoDaddy may ask for extra two-step verification.
:::

When you're done, continue to [Verify the Switch](./verify). Having trouble? See the [FAQ](./faq).
