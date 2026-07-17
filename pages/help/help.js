Page({
  data: {
    activeFaq: 0,
    entryList: [
      {
        title: '完善档案',
        desc: '体质与状态',
        icon: '体',
        type: 'profile'
      },
      {
        title: '药方审查',
        desc: '识别与提示',
        icon: '审',
        type: 'audit'
      },
      {
        title: '膳食推荐',
        desc: '节气与天气',
        icon: '荐',
        type: 'recommend'
      },
      {
        title: '食养记录',
        desc: '每日观察',
        icon: '记',
        type: 'record'
      }
    ],
    guideList: [
      {
        title: '第一步：完善体质档案',
        desc: '在“我的-体质档案”中填写年龄范围、体质倾向、近期症状等信息，后续推荐会优先参考这些内容。'
      },
      {
        title: '第二步：查看食养推荐',
        desc: '进入“膳食推荐”或首页推荐区域，查看结合季节、节气、天气和个人档案生成的食养建议。'
      },
      {
        title: '第三步：记录食养反馈',
        desc: '在“食养记录”中记录吃了什么、何时食用、身体感受和备注，便于后续观察变化。'
      },
      {
        title: '第四步：谨慎参考审查结果',
        desc: '药方审查结果用于辅助理解风险点，不能替代医生诊断、处方和用药指导。'
      }
    ],
    faqList: [
      {
        q: '为什么推荐内容会变化？',
        a: '推荐会受到季节、节气、天气、体质档案和近期状态影响。完善档案后，推荐会更贴近日常食养场景。'
      },
      {
        q: '药方审查结果可以直接作为用药依据吗？',
        a: '不可以。药方审查仅用于提示可能的配伍、禁忌和注意事项，疾病诊断、治疗和用药应以医生意见为准。'
      },
      {
        q: '定位权限有什么作用？',
        a: '定位权限用于获取本地天气信息，从而辅助生成与气温、湿度、降雨等环境相关的食养建议。'
      },
      {
        q: '食养记录保存在哪里？',
        a: '当前记录主要保存在本机小程序缓存中。清理缓存或更换设备后，历史记录可能无法恢复。'
      }
    ]
  },

  goBack() {
    const pages = getCurrentPages()

    if (pages.length > 1) {
      wx.navigateBack()
      return
    }

    wx.switchTab({
      url: '/pages/mine/mine'
    })
  },

  handleEntryTap(event) {
    const type = event.currentTarget.dataset.type

    const routes = {
      profile: '/pages/profile/profile',
      audit: '/pages/audit/audit',
      recommend: '/pages/recommend/recommend',
      record: '/pages/record/record'
    }

    const tabRoutes = [
      '/pages/audit/audit',
      '/pages/recommend/recommend'
    ]

    const url = routes[type]

    if (!url) {
      return
    }

    if (tabRoutes.indexOf(url) >= 0) {
      wx.switchTab({
        url,
        fail: () => {
          wx.navigateTo({
            url,
            fail(error) {
              console.error('打开页面失败：', error)
              wx.showToast({
                title: '页面打开失败',
                icon: 'none'
              })
            }
          })
        }
      })

      return
    }

    wx.navigateTo({
      url,
      fail(error) {
        console.error('打开页面失败：', error)
        wx.showToast({
          title: '页面打开失败',
          icon: 'none'
        })
      }
    })
  },

  toggleFaq(event) {
    const index = Number(event.currentTarget.dataset.index)

    this.setData({
      activeFaq: this.data.activeFaq === index ? -1 : index
    })
  },

  copyServiceInfo() {
    const text = '膳安录帮助：请先完善体质档案，再查看食养推荐，并通过食养记录持续观察身体反馈。'

    wx.setClipboardData({
      data: text,
      success() {
        wx.showToast({
          title: '帮助信息已复制',
          icon: 'success'
        })
      }
    })
  }
})
