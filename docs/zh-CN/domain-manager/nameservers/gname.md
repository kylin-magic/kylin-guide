---
prev:
  text: 修改 DNS 服务器（NS）
  link: /zh-CN/domain-manager/nameservers/
next:
  text: 验证生效
  link: /zh-CN/domain-manager/nameservers/verify
---

# GNAME

在 GNAME 修改 NS 只需 4 步：**进入管理中心 → 打开我的域名 → 进入域名管理 → 修改 DNS**。截图中的红色序号与下文步骤一一对应。

::: info 关于界面文字
控制台会不定期改版，按钮名称和位置可能与截图略有出入。按照“找到域名 → 修改 DNS → 改为自定义 → 填入 NS → 保存”的思路操作即可，填写要点见 [修改 DNS 服务器（NS）](./#fill-tips)。
:::

## 1. 进入管理中心

打开 [www.gname.com](https://www.gname.com) 并登录。登录后把鼠标移到右上角的 **ID**，在弹出的面板中点击 **管理**，进入管理中心。

![GNAME 首页：鼠标移到右上角 ID，点击弹出面板中的“管理”](/images/domain-manager/nameservers/gname/01-login-manage.webp)

::: tip
也可以直接点击顶部导航栏的 **管理中心** 进入。
:::

## 2. 打开“我的域名”

在 **我的账户** 页面向下找到 **我的域名** 区域，点击 **N 个我的域名** 右侧的 **前往管理**（图中序号 2）。

![我的账户页：在“我的域名”区域点击“前往管理”](/images/domain-manager/nameservers/gname/02-account-my-domains.webp)

::: tip
也可以通过左侧菜单 **域名管理 → 我的域名** 进入。
:::

## 3. 进入域名管理

在域名列表中找到要修改的域名，点击右侧 **操作** 列中的 **管理**（图中序号 3）。

![我的域名列表：找到要修改的域名，点击右侧“管理”](/images/domain-manager/nameservers/gname/03-domain-list.webp)

列表中的 **域名DNS** 一列会显示当前使用的 NS。GNAME 默认 DNS 一般是 `a.share-dns.com`、`b.share-dns.net`，建议先记录下来，方便日后改回。

## 4. 点击“修改DNS”

进入域名管理页后，在 **常用功能** 区域找到 **域名DNS** 一行，点击右侧的 **修改DNS**（图中序号 4）。

![域名管理页：在“常用功能 → 域名DNS”一行点击“修改DNS”](/images/domain-manager/nameservers/gname/04-domain-detail.webp)

## 5. 填入新的 NS 并保存

在弹出的 **修改DNS** 窗口中：

1. 选择 **自定义DNS**，不要选“本站默认高防DNS”。
2. 删除原有地址，在第一个输入框填入第一条 NS（图中序号 5）。
3. 在第二个输入框填入第二条 NS（图中序号 6）。
4. 点击 **修改DNS** 保存（图中序号 7）。

![修改DNS 弹窗：选择“自定义DNS”，填入两条 NS，点击“修改DNS”](/images/domain-manager/nameservers/gname/05-modify-dns.webp)

以 Cloudflare 为例，填写内容类似：

| 输入框 | 填写内容（示例） |
| --- | --- |
| 第 1 条 | `ada.ns.cloudflare.com` |
| 第 2 条 | `bob.ns.cloudflare.com` |

::: warning 填写要点
- 以 DNS 服务商**你自己账号里显示的** NS 为准，不要照抄示例。
- 只保留新服务商的两条 NS，不需要点击 **增加DNS** 添加更多。
- 不要带 `http://`、末尾的 `.` 或空格，最好直接复制粘贴。
:::

保存后，如果 GNAME 要求进行**邮箱验证码、手机验证码或安全密码**验证，按提示完成即可。回到域名管理页，**域名DNS** 一行应显示为你刚填入的 NS。

::: tip 批量修改
在左侧菜单 **域名管理 → 批量操作** 中可以一次修改多个域名的 DNS。
:::

::: details 提交失败怎么办？
- **域名开启了保护**：如果域名状态旁显示已开启“域名保护”，先关闭后再修改。
- **需要实名认证**：先在 GNAME 完成域名实名认证（国内后缀必需）。
- **提示 DNS 不存在 / 格式错误**：检查是否拼写错误或带了多余字符。
- 仍无法解决时，联系 GNAME 在线客服或提交工单。
:::

改完后进入 [验证生效](./verify)。遇到问题请看 [常见问题](./faq)。
