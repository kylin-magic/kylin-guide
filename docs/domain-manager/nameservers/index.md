# Change Nameservers (NS)

This section shows how to change a domain's **nameservers (NS)** in your **registrar's** console, handing DNS resolution to the DNS provider you use (e.g. Cloudflare, DNSPod, Alibaba Cloud DNS).

::: tip What does "changing nameservers" mean?
The registrar holds the *ownership* of the domain; the nameservers decide *where the domain resolves to*. Changing NS only hands **DNS resolution** to the new provider. The domain stays registered at the original registrar, and renewals and ownership changes are still done there.
:::

## Choose your registrar

Change the NS wherever the domain is registered. Not sure? Look the domain up on [ICANN Lookup](https://lookup.icann.org) and check the `Registrar` field.

### Chinese registrars

| Registrar | Website | Guide |
| --- | --- | --- |
| GNAME | [gname.com](https://www.gname.com) | [View](./gname) |
| Alibaba Cloud (Wanwang) | [wanwang.aliyun.com](https://wanwang.aliyun.com) | [View](./aliyun) |
| Tencent Cloud (DNSPod) | [cloud.tencent.com](https://cloud.tencent.com) | [View](./tencent) |
| West.cn | [west.cn](https://www.west.cn) | [View](./west) |

### International registrars

| Registrar | Website | Guide |
| --- | --- | --- |
| Namecheap | [namecheap.com](https://www.namecheap.com) | [View](./namecheap) |
| GoDaddy | [godaddy.com](https://www.godaddy.com) | [View](./godaddy) |
| NameSilo | [namesilo.com](https://www.namesilo.com) | [View](./namesilo) |
| Porkbun | [porkbun.com](https://porkbun.com) | [View](./porkbun) |
| Dynadot | [dynadot.com](https://www.dynadot.com) | [View](./dynadot) |
| Spaceship | [spaceship.com](https://www.spaceship.com) | [View](./spaceship) |

::: info Not listed?
Every registrar works the same way: **find the domain → open the DNS servers / Nameservers setting → switch to custom → enter the new NS → save**. Follow any of the guides as a template.
:::

## Prerequisites

| Item | Notes |
| --- | --- |
| Registrar account | You can log in and the domain is in that account |
| New nameservers | You already have the NS from your DNS provider, e.g. the two `*.ns.cloudflare.com` assigned by Cloudflare |
| Healthy domain status | Not expired, and not in `clientHold` / `serverHold` |
| Real-name verification (if required) | `.cn`, `.中国` and other Chinese TLDs must pass real-name verification before they resolve; some Chinese registrars require it for every TLD |
| Current DNS records | If a website or mailbox already uses the domain, **take a screenshot or export** the current records and make sure the same records exist at the new provider |

::: warning Turn off DNSSEC first
If you enabled **DNSSEC** for the domain at the registrar, **disable it (remove the DS record) before changing nameservers**, or validation will fail after the switch and the domain will stop resolving.
:::

## Things to watch (all registrars) {#fill-tips}

- Use **the nameservers shown in your own DNS provider account**, not the examples in these guides.
- Remove the registrar's default NS and keep **only** the new provider's NS — don't mix providers.
- No `http://`, trailing `.` or spaces — copy and paste them.
- **Take a screenshot** of the original NS before changing, in case you want to switch back.

## Time required

- Hands-on work: about 5 minutes
- NS propagation: usually minutes to a few hours, occasionally up to 24–48 hours

When you're done, continue to [Verify the Switch](./verify).
