# Verify the Switch

A nameserver change has to be published by the registry and wait for DNS caches to expire. It usually takes **a few minutes to a few hours**, and up to **24–48 hours** at most.

## Verify from the command line

::: code-group

```bash [macOS / Linux]
# Ask public resolvers directly, bypassing local cache
dig NS example.com @1.1.1.1 +short
dig NS example.com @8.8.8.8 +short
```

```powershell [Windows]
nslookup -type=NS example.com 1.1.1.1
```

:::

If the result shows the nameservers you entered, it's live, for example:

```text
ada.ns.cloudflare.com.
bob.ns.cloudflare.com.
```

## Verify with WHOIS

Look the domain up on [ICANN Lookup](https://lookup.icann.org). The `Name Server` field should show the new NS. WHOIS reflects the **registry** data: if WHOIS is updated but `dig` still shows the old values, it's only caching — just wait.

## Confirm at your DNS provider

Most DNS providers detect automatically whether the NS points to them. For example, when the domain's status in Cloudflare changes from **Pending** to **Active**, the switch is complete.

🎉 Done. From now on, manage all DNS records at the new DNS provider; records at the registrar no longer take effect.
