Page({
  data: {
    appName: '膳安录',
    version: '1.0.0',
    featureList: [
      {
        title: '药方审查',
        desc: '辅助识别药方内容，提示药食同源、配伍风险和注意事项。'
      },
      {
        title: '膳食推荐',
        desc: '结合体质档案、季节节气和天气状态，生成食养建议。'
      },
      {
        title: '食养记录',
        desc: '记录每日食养内容、用餐时间和身体感受，便于持续观察。'
      },
      {
        title: '本草图鉴',
        desc: '整理常见本草与食材信息，辅助了解食养知识。'
      }
    ],
    principleList: [
      '以日常食养记录为基础，帮助用户形成连续的健康观察习惯。',
      '推荐内容仅作为食养参考，不替代医生诊断和治疗意见。',
      '涉及特殊人群、慢性疾病或正在用药时，应优先咨询专业医生。'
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

  goHelp() {
    wx.navigateTo({
      url: '/pages/help/help',
      fail(error) {
        console.error('打开帮助中心失败：', error)
        wx.showToast({
          title: '页面打开失败',
          icon: 'none'
        })
      }
    })
  },

  copyIntro() {
    const text = '膳安录是一款面向日常食养管理的微信小程序，提供药方审查、膳食推荐、食养记录和本草图鉴等功能。'

    wx.setClipboardData({
      data: text,
      success() {
        wx.showToast({
          title: '简介已复制',
          icon: 'success'
        })
      }
    })
  },

  openFeedback() {
    wx.showToast({
      title: '请通过“我的-意见反馈”提交',
      icon: 'none'
    })
  }
})
