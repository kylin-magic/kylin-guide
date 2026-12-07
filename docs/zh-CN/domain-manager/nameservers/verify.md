# 验证生效

NS 修改需要注册局同步并等待各地 DNS 缓存过期，通常**几分钟到几小时**生效，最长 **24–48 小时**。

## 用命令行验证

::: code-group

```bash [macOS / Linux]
# 直接向公共 DNS 查询，绕过本地缓存
dig NS example.com @1.1.1.1 +short
dig NS example.com @8.8.8.8 +short
```

```powershell [Windows]
nslookup -type=NS example.com 1.1.1.1
```

:::

返回结果为你填入的 NS 即表示已生效，例如：

```text
ada.ns.cloudflare.com.
bob.ns.cloudflare.com.
```

## 用 WHOIS 验证

在 [ICANN Lookup](https://lookup.icann.org) 查询域名，`Name Server` 字段应已变为新的 NS。WHOIS 显示的是**注册局**上的数据：如果这里已更新而 `dig` 仍是旧值，说明只是缓存尚未过期，耐心等待即可。

## 在 DNS 服务商确认

大多数 DNS 服务商会自动检测 NS 是否指向自己。例如 Cloudflare 中域名状态从 **待处理（Pending）** 变为 **有效（Active）**，即表示接管成功。

🎉 完成。之后所有解析记录都在新的 DNS 服务商中管理，注册商那边的解析记录将不再生效。
