const {
  getUserProfile
} = require('../../utils/user-profile.js')

const RECORD_STORAGE_KEY = 'food_care_records'
const USER_INFO_STORAGE_KEY = 'mine_user_info'
const LOCATION_STORAGE_KEY = 'mine_location_info'

Page({
  data: {
    profile: null,
    profileCompleted: false,
    constitutionText: '待完善',
    symptomText: '待完善',
    recordCount: 0,

    userInfo: {
      nickName: '膳安录用户',
      avatarUrl: ''
    },

    userInfoDraft: {
      nickName: '膳安录用户',
      avatarUrl: ''
    },

    showSettingPanel: false,
    locationAuthorized: false,
    locationInfo: null
  },

  onShow() {
    this.loadUserInfo()
    this.loadMineData()
    this.loadLocationInfo()
  },

  loadMineData() {
    let profile = {}

    try {
      profile = getUserProfile() || {}
    } catch (error) {
      console.warn('读取用户档案失败：', error)
      profile = {}
    }

    const records = wx.getStorageSync(RECORD_STORAGE_KEY)
    const recordList = Array.isArray(records) ? records : []

    const symptoms = Array.isArray(profile.symptoms)
      ? profile.symptoms
      : []

    const symptomText = symptoms.length
      ? symptoms.slice(0, 2).join('、')
      : '待完善'

    this.setData({
      profile,
      profileCompleted: !!profile.completed,
      constitutionText: profile.constitution || '待完善',
      symptomText,
      recordCount: recordList.length
    })
  },

  loadUserInfo() {
    const savedInfo = wx.getStorageSync(USER_INFO_STORAGE_KEY) || {}

    const userInfo = {
      nickName: savedInfo.nickName || '膳安录用户',
      avatarUrl: savedInfo.avatarUrl || ''
    }

    this.setData({
      userInfo,
      userInfoDraft: {
        nickName: userInfo.nickName,
        avatarUrl: userInfo.avatarUrl
      }
    })
  },

  saveUserInfo(userInfo) {
    wx.setStorageSync(USER_INFO_STORAGE_KEY, userInfo)

    this.setData({
      userInfo,
      userInfoDraft: {
        nickName: userInfo.nickName,
        avatarUrl: userInfo.avatarUrl
      }
    })
  },

  openUserInfoSetting() {
    this.setData({
      showSettingPanel: true,
      userInfoDraft: {
        nickName: this.data.userInfo.nickName || '膳安录用户',
        avatarUrl: this.data.userInfo.avatarUrl || ''
      }
    })

    this.loadLocationInfo()
  },

  openSetting() {
    this.openUserInfoSetting()
  },

  closeSettingPanel() {
    this.setData({
      showSettingPanel: false
    })
  },

  onChooseAvatarQuick(event) {
    const avatarUrl = event && event.detail
      ? event.detail.avatarUrl
      : ''

    if (!avatarUrl) {
      return
    }

    this.saveUserInfo({
      nickName: this.data.userInfo.nickName || '膳安录用户',
      avatarUrl
    })

    wx.showToast({
      title: '头像已更新',
      icon: 'success'
    })
  },

  onChooseAvatar(event) {
    const avatarUrl = event && event.detail
      ? event.detail.avatarUrl
      : ''

    if (!avatarUrl) {
      return
    }

    this.setData({
      'userInfoDraft.avatarUrl': avatarUrl
    })
  },

  onNicknameInput(event) {
    const value = event && event.detail
      ? event.detail.value
      : ''

    this.setData({
      'userInfoDraft.nickName': value
    })
  },

  savePersonalSetting() {
    const nickName = String(
      this.data.userInfoDraft.nickName || ''
    ).trim() || '膳安录用户'

    const avatarUrl = this.data.userInfoDraft.avatarUrl || ''

    this.saveUserInfo({
      nickName,
      avatarUrl
    })

    this.setData({
      showSettingPanel: false
    })

    wx.showToast({
      title: '保存成功',
      icon: 'success'
    })
  },

  loadLocationInfo() {
    const locationInfo = wx.getStorageSync(LOCATION_STORAGE_KEY) || null

    wx.getSetting({
      success: (result) => {
        const authorized = !!result.authSetting['scope.userLocation']

        this.setData({
          locationAuthorized: authorized,
          locationInfo: authorized ? locationInfo : null
        })
      },

      fail: () => {
        this.setData({
          locationAuthorized: false,
          locationInfo: null
        })
      }
    })
  },

  openSystemLocationSetting() {
    wx.openSetting({
      success: () => {
        this.loadLocationInfo()

        wx.showToast({
          title: '权限已更新',
          icon: 'success'
        })
      },

      fail(error) {
        console.error('打开权限管理失败：', error)

        wx.showToast({
          title: '权限管理打开失败',
          icon: 'none'
        })
      }
    })
  },

  requestLocationPermission() {
    this.openSystemLocationSetting()
  },

  toggleLocationUsage() {
    this.openSystemLocationSetting()
  },

  getCurrentLocation() {
    wx.getLocation({
      type: 'gcj02',

      success: (result) => {
        const locationInfo = {
          latitude: result.latitude,
          longitude: result.longitude,
          updateTime: this.formatTime(new Date())
        }

        wx.setStorageSync(LOCATION_STORAGE_KEY, locationInfo)

        this.setData({
          locationAuthorized: true,
          locationInfo
        })

        wx.showToast({
          title: '定位已更新',
          icon: 'success'
        })
      },

      fail: (error) => {
        console.error('获取定位失败：', error)

        wx.showToast({
          title: '定位获取失败',
          icon: 'none'
        })
      }
    })
  },

  formatTime(date) {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const hour = String(date.getHours()).padStart(2, '0')
    const minute = String(date.getMinutes()).padStart(2, '0')

    return `${year}-${month}-${day} ${hour}:${minute}`
  },

  goProfile() {
    wx.navigateTo({
      url: '/pages/profile/profile',

      fail(error) {
        console.error('打开体质档案失败：', error)

        wx.showToast({
          title: '页面打开失败',
          icon: 'none'
        })
      }
    })
  },

  goRecord() {
    wx.navigateTo({
      url: '/pages/food-record/food-record',

      fail(error) {
        console.error('打开食养记录失败：', error)

        wx.showToast({
          title: '页面打开失败',
          icon: 'none'
        })
      }
    })
  },

  goAudit() {
    wx.switchTab({
      url: '/pages/audit/audit',

      fail(error) {
        console.error('打开药方审查失败：', error)

        wx.showToast({
          title: '页面打开失败',
          icon: 'none'
        })
      }
    })
  },

  goRecommend() {
    wx.switchTab({
      url: '/pages/recommend/recommend',

      fail(error) {
        console.error('打开膳食推荐失败：', error)

        wx.showToast({
          title: '页面打开失败',
          icon: 'none'
        })
      }
    })
  },

  goHerbBook() {
    wx.navigateTo({
      url: '/pages/herb-book/herb-book',

      fail(error) {
        console.error('打开本草图鉴失败：', error)

        wx.showToast({
          title: '页面打开失败',
          icon: 'none'
        })
      }
    })
  },

  openAbout() {
    wx.navigateTo({
      url: '/pages/about/about',

      fail(error) {
        console.error('打开关于我们失败：', error)

        wx.showToast({
          title: '页面打开失败',
          icon: 'none'
        })
      }
    })
  },

  openHelp() {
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
  }
})
