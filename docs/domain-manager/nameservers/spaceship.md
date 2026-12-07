---
prev:
  text: Change Nameservers (NS)
  link: /domain-manager/nameservers/
next:
  text: Verify the Switch
  link: /domain-manager/nameservers/verify
---

# Spaceship

::: info About UI labels
Consoles are redesigned from time to time, so button names may differ slightly from this guide. Just follow the flow: find the domain → open the DNS server settings → switch to custom → enter the NS → save. See [Things to watch](./#fill-tips).
:::

## 1. Log in to the console

Go to [www.spaceship.com](https://www.spaceship.com), log in and open **Launchpad → Domain Manager**.

## 2. Find your domain

Click the domain in the list to open its details.

## 3. Change the nameservers

1. Find **Nameservers & DNS** (or **Nameservers**) and click **Change**. Take a screenshot of the current values first (usually Spaceship's default `*.spaceship.net`).
2. Choose **Custom nameservers**.
3. Remove the existing entries and enter the new NS.
4. Click **Save**.

When you're done, continue to [Verify the Switch](./verify). Having trouble? See the [FAQ](./faq).
