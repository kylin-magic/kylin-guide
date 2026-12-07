import {defineConfig, type DefaultTheme} from 'vitepress'

function zhSidebar(): DefaultTheme.SidebarItem[] {
  const base = '/zh-CN/domain-manager/'
  const ns = base + 'nameservers/'
  return [
    {
      text: '域名管理',
      items: [{text: '分类总览', link: base}]
    },
    {
      text: '修改 DNS 服务器（NS）',
      collapsed: false,
      items: [
        {text: '概览与准备', link: ns},
        {
          text: '国内注册商',
          collapsed: false,
          items: [
            {text: 'GNAME', link: ns + 'gname'},
            {text: '阿里云（万网）', link: ns + 'aliyun'},
            {text: '腾讯云（DNSPod）', link: ns + 'tencent'},
            {text: '西部数码', link: ns + 'west'}
          ]
        },
        {
          text: '海外注册商',
          collapsed: false,
          items: [
            {text: 'Namecheap', link: ns + 'namecheap'},
            {text: 'GoDaddy', link: ns + 'godaddy'},
            {text: 'NameSilo', link: ns + 'namesilo'},
            {text: 'Porkbun', link: ns + 'porkbun'},
            {text: 'Dynadot', link: ns + 'dynadot'},
            {text: 'Spaceship', link: ns + 'spaceship'}
          ]
        },
        {text: '验证生效', link: ns + 'verify'},
        {text: '常见问题', link: ns + 'faq'}
      ]
    }
  ]
}

function enSidebar(): DefaultTheme.SidebarItem[] {
  const base = '/domain-manager/'
  const ns = base + 'nameservers/'
  return [
    {
      text: 'Domain Manager',
      items: [{text: 'All Categories', link: base}]
    },
    {
      text: 'Change Nameservers (NS)',
      collapsed: false,
      items: [
        {text: 'Overview & Prerequisites', link: ns},
        {
          text: 'Chinese Registrars',
          collapsed: false,
          items: [
            {text: 'GNAME', link: ns + 'gname'},
            {text: 'Alibaba Cloud (Wanwang)', link: ns + 'aliyun'},
            {text: 'Tencent Cloud (DNSPod)', link: ns + 'tencent'},
            {text: 'West.cn', link: ns + 'west'}
          ]
        },
        {
          text: 'International Registrars',
          collapsed: false,
          items: [
            {text: 'Namecheap', link: ns + 'namecheap'},
            {text: 'GoDaddy', link: ns + 'godaddy'},
            {text: 'NameSilo', link: ns + 'namesilo'},
            {text: 'Porkbun', link: ns + 'porkbun'},
            {text: 'Dynadot', link: ns + 'dynadot'},
            {text: 'Spaceship', link: ns + 'spaceship'}
          ]
        },
        {text: 'Verify the Switch', link: ns + 'verify'},
        {text: 'FAQ', link: ns + 'faq'}
      ]
    }
  ]
}

export default defineConfig({
  title: 'Kylin Guide',
  cleanUrls: true,
  lastUpdated: true,
  head: [['link', {rel: 'icon', href: '/avatar.png', type: 'image/png'}]],

  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      description: 'Kylin Guide — practical, step-by-step guides',
      themeConfig: {
        nav: [
          {text: 'Home', link: '/'},
        ],
        sidebar: {'/domain-manager/': enSidebar()},
        outline: {level: [2, 3]}
      }
    },
    'zh-CN': {
      label: '简体中文',
      lang: 'zh-CN',
      link: '/zh-CN/',
      description: 'Kylin Guide —— 实用的图文操作教程',
      themeConfig: {
        nav: [
          {text: '首页', link: '/zh-CN/'},
        ],
        sidebar: {'/zh-CN/domain-manager/': zhSidebar()},
        outline: {level: [2, 3], label: '本页目录'},
        docFooter: {prev: '上一页', next: '下一页'},
        lastUpdated: {text: '最后更新'},
        returnToTopLabel: '回到顶部',
        sidebarMenuLabel: '菜单',
        darkModeSwitchLabel: '主题',
        langMenuLabel: '切换语言'
      }
    }
  },

  themeConfig: {
    logo: {src: '/avatar.png', alt: 'Kylin'},
    siteTitle: 'Kylin Guide',
    search: {
      provider: 'local',
      options: {
        locales: {
          'zh-CN': {
            translations: {
              button: {buttonText: '搜索', buttonAriaLabel: '搜索'},
              modal: {
                noResultsText: '没有找到结果',
                resetButtonTitle: '清除',
                footer: {selectText: '选择', navigateText: '切换', closeText: '关闭'}
              }
            }
          }
        }
      }
    }
  }
})
