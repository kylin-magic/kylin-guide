# FAQ

## Will changing nameservers take my site down?

Not if **every DNS record is already set up** at the new provider: during propagation the old and new DNS return the same answers, so visitors won't notice. The most common mistake is **missing MX / TXT mail records**, which breaks email.

## Submission failed — what now?

- **Domain is locked**: check for a lock such as "Update Lock" / `clientUpdateProhibited` and turn it off first. This is not the same as a "Transfer Lock", which doesn't block NS changes.
- **Real-name verification required**: complete the domain's real-name verification at the registrar.
- **DNS server not found / invalid format**: check for typos or extra characters.
- **Newly registered / just transferred**: some registrars restrict changes for a short time after registration or transfer — try again later.
- Still stuck? Contact the registrar's support or open a ticket.

## It's been a long time and it's still not live?

1. Run `dig NS yourdomain @1.1.1.1 +short` to see whether the NS changed.
2. Check WHOIS to confirm the registry shows the new NS.
3. Make sure the NS you entered **exactly match what your DNS provider currently shows** (deleting and re-adding a site in Cloudflare can change them).
4. Make sure no registrar default NS or third-party NS entry remains.
5. Make sure the domain isn't in `serverHold` / `clientHold` (unverified, expired or suspended).

If it's still not live after 48 hours, ask the registrar's support whether the registry has been updated.

## Do I still add DNS records at the registrar?

No — and they **won't take effect**. Once NS points to the new provider, all records are managed there. The registrar only handles registration, renewal, real-name verification and ownership.

## How do I switch back to the registrar's default DNS?

In the registrar's DNS server settings choose **Use default DNS** (or re-enter the original NS from your screenshot), then recreate your records in the registrar's DNS management.

## My domain is registered with Cloudflare Registrar — can I change the NS?

No. Domains registered with Cloudflare must use Cloudflare DNS. To use another DNS provider, transfer the domain to another registrar first.

## Does this affect renewal or transfers?

No. Renewals and ownership changes still happen at the original registrar, and keeping the current NS doesn't affect transferring the domain out.
