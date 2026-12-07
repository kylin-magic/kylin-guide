---
prev:
  text: Change Nameservers (NS)
  link: /domain-manager/nameservers/
next:
  text: Verify the Switch
  link: /domain-manager/nameservers/verify
---

# NameSilo

::: info About UI labels
Consoles are redesigned from time to time, so button names may differ slightly from this guide. Just follow the flow: find the domain → open the DNS server settings → switch to custom → enter the NS → save. See [Things to watch](./#fill-tips).
:::

## 1. Log in to the console

Go to [www.namesilo.com](https://www.namesilo.com), log in and open **Account → Domain Manager**.

## 2. Find your domain

Click the domain name in the list to open the **Domain Console**.

## 3. Change the nameservers

1. Click **Change** next to **NameServers**. Take a screenshot of the current values first (usually `*.dnsowl.com`).
2. Remove the existing entries, enter the new NS in **NameServer 1** and **NameServer 2**, and leave the rest empty.
3. Click **SUBMIT** to save.

::: tip Bulk changes
Tick several domains in **Domain Manager** and click the **Change Nameservers** icon in the toolbar to change them at once.
:::

When you're done, continue to [Verify the Switch](./verify). Having trouble? See the [FAQ](./faq).
