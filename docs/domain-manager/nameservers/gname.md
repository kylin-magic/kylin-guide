---
prev:
  text: Change Nameservers (NS)
  link: /domain-manager/nameservers/
next:
  text: Verify the Switch
  link: /domain-manager/nameservers/verify
---

# GNAME

Changing NS at GNAME takes 4 steps: **open the management center → open My Domains → open domain management → modify DNS**. The red numbers in the screenshots match the steps below.

::: info About UI labels
The console is redesigned from time to time, so button names and positions may differ slightly from the screenshots. Just follow the flow: find the domain → modify DNS → switch to custom → enter the NS → save. See [Things to watch](./#fill-tips).
:::

## 1. Open the management center

Go to [www.gname.com](https://www.gname.com) and log in. Hover over your **ID** in the top-right corner and click **管理 (Manage)** in the pop-up panel to open the management center.

![GNAME home: hover over the ID in the top-right corner and click "Manage" in the pop-up panel](/images/domain-manager/nameservers/gname/01-login-manage.webp)

::: tip
You can also click **管理中心 (Management Center)** in the top navigation bar.
:::

## 2. Open "My Domains"

On the **我的账户 (My Account)** page, scroll down to the **我的域名 (My Domains)** section and click **前往管理 (Go to manage)** next to **N 个我的域名 (N domains)** — number 2 in the screenshot.

![My Account page: click "Go to manage" in the My Domains section](/images/domain-manager/nameservers/gname/02-account-my-domains.webp)

::: tip
You can also use the left menu: **域名管理 → 我的域名 (Domains → My Domains)**.
:::

## 3. Open domain management

Find the domain in the list and click **管理 (Manage)** in the **操作 (Actions)** column on the right — number 3 in the screenshot.

![My Domains list: find the domain and click "Manage" on the right](/images/domain-manager/nameservers/gname/03-domain-list.webp)

The **域名DNS (Domain DNS)** column shows the NS currently in use. GNAME's default DNS is usually `a.share-dns.com` and `b.share-dns.net` — note them down in case you want to switch back.

## 4. Click "修改DNS (Modify DNS)"

On the domain management page, find the **域名DNS (Domain DNS)** row under **常用功能 (Common Functions)** and click **修改DNS (Modify DNS)** on the right — number 4 in the screenshot.

![Domain management page: click "Modify DNS" in the Common Functions → Domain DNS row](/images/domain-manager/nameservers/gname/04-domain-detail.webp)

## 5. Enter the new NS and save

In the **修改DNS (Modify DNS)** dialog:

1. Choose **自定义DNS (Custom DNS)** — not "本站默认高防DNS (default DNS)".
2. Remove the existing entries and enter the first NS in the first field (number 5).
3. Enter the second NS in the second field (number 6).
4. Click **修改DNS (Modify DNS)** to save (number 7).

![Modify DNS dialog: choose "Custom DNS", enter two NS, click "Modify DNS"](/images/domain-manager/nameservers/gname/05-modify-dns.webp)

Using Cloudflare as an example, the values look like this:

| Field | Value (example) |
| --- | --- |
| 1st | `ada.ns.cloudflare.com` |
| 2nd | `bob.ns.cloudflare.com` |

::: warning Things to watch
- Use **the nameservers shown in your own DNS provider account**, not the example.
- Keep only the new provider's two NS — no need to click **增加DNS (Add DNS)**.
- No `http://`, trailing `.` or spaces — copy and paste them.
:::

If GNAME asks for an **email code, SMS code or security password** after saving, follow the prompts. Back on the domain management page, the **域名DNS (Domain DNS)** row should show the NS you just entered.

::: tip Bulk changes
Use **域名管理 → 批量操作 (Domains → Bulk Actions)** in the left menu to change DNS for several domains at once.
:::

::: details What if submission fails?
- **Domain protection is on**: if "domain protection" is enabled next to the domain status, turn it off first.
- **Real-name verification required**: complete the domain's real-name verification at GNAME (mandatory for Chinese TLDs).
- **DNS server not found / invalid format**: check for typos or extra characters.
- Still stuck? Contact GNAME live support or open a ticket.
:::

When you're done, continue to [Verify the Switch](./verify). Having trouble? See the [FAQ](./faq).
