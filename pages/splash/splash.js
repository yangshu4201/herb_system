Page({
  data: {
    countdown: 3,
    navigating: false
  },

  onLoad() {
    this.startCountdown()
  },

  startCountdown() {
    this.countdownTimer = setInterval(() => {
      const nextCountdown = this.data.countdown - 1

      if (nextCountdown <= 0) {
        this.enterHome()
        return
      }

      this.setData({
        countdown: nextCountdown
      })
    }, 1000)
  },

  skipSplash() {
    this.enterHome()
  },

  enterHome() {
    if (this.data.navigating) {
      return
    }

    this.setData({
      navigating: true
    })

    this.clearCountdown()

    wx.reLaunch({
      url: '/pages/index/index',

      fail: (error) => {
        console.error('进入首页失败：', error)

        this.setData({
          navigating: false
        })

        wx.showToast({
          title: '进入首页失败',
          icon: 'none'
        })
      }
    })
  },

  clearCountdown() {
    if (this.countdownTimer) {
      clearInterval(this.countdownTimer)
      this.countdownTimer = null
    }
  },

  onUnload() {
    this.clearCountdown()
  }
})