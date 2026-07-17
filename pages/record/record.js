const {
  readFoodRecords,
  saveManualFoodRecord,
  deleteFoodRecord,
  clearFoodRecords
} = require('../../utils/food-record-store.js')

Page({
  data: {
    recordList: [],
    totalCount: 0,
    recommendCount: 0,
    manualCount: 0,
    activeId: '',
    showForm: false,
    mealOptions: [
      '早餐',
      '午餐',
      '晚餐',
      '加餐',
      '其他'
    ],
    form: {
      title: '',
      mealTime: '早餐',
      mealIndex: 0,
      feeling: '',
      note: ''
    }
  },

  onShow() {
    this.loadRecords()
  },

  loadRecords() {
    const records = readFoodRecords()
    const recommendCount = records.filter(function(item) {
      return item.source === 'recommend'
    }).length

    const manualCount = records.filter(function(item) {
      return item.source === 'manual'
    }).length

    this.setData({
      recordList: records,
      totalCount: records.length,
      recommendCount: recommendCount,
      manualCount: manualCount
    })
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

  openForm() {
    this.setData({
      showForm: true,
      form: {
        title: '',
        mealTime: '早餐',
        mealIndex: 0,
        feeling: '',
        note: ''
      }
    })
  },

  closeForm() {
    this.setData({
      showForm: false
    })
  },

  onTitleInput(event) {
    this.setData({
      'form.title': event.detail.value
    })
  },

  onFeelingInput(event) {
    this.setData({
      'form.feeling': event.detail.value
    })
  },

  onNoteInput(event) {
    this.setData({
      'form.note': event.detail.value
    })
  },

  onMealChange(event) {
    const index = Number(event.detail.value)
    const mealTime = this.data.mealOptions[index] || '其他'

    this.setData({
      'form.mealIndex': index,
      'form.mealTime': mealTime
    })
  },

  saveManualRecord() {
    const result = saveManualFoodRecord(this.data.form)

    if (!result.saved) {
      wx.showToast({
        title: result.error || '保存失败',
        icon: 'none'
      })
      return
    }

    wx.showToast({
      title: '已保存',
      icon: 'success'
    })

    this.setData({
      showForm: false
    })

    this.loadRecords()
  },

  toggleDetail(event) {
    const id = event.currentTarget.dataset.id

    this.setData({
      activeId: this.data.activeId === id ? '' : id
    })
  },

  deleteRecord(event) {
    const id = event.currentTarget.dataset.id

    wx.showModal({
      title: '删除记录',
      content: '确定删除这条食养记录吗？',
      confirmText: '删除',
      confirmColor: '#9a3e34',
      success: (result) => {
        if (!result.confirm) {
          return
        }

        deleteFoodRecord(id)
        this.loadRecords()

        wx.showToast({
          title: '已删除',
          icon: 'success'
        })
      }
    })
  },

  goSeasonNetwork(event) {
    const season = event.currentTarget.dataset.season || 'auto'
  
    wx.navigateTo({
      url: '/pages/season-network/season-network?season=' + season,
  
      fail(error) {
        console.error('打开四时安养失败：', error)
  
        wx.showToast({
          title: '页面打开失败',
          icon: 'none'
        })
      }
    })
  },

  clearAllRecords() {
    if (!this.data.recordList.length) {
      wx.showToast({
        title: '暂无记录',
        icon: 'none'
      })
      return
    }

    wx.showModal({
      title: '清空记录',
      content: '确定清空全部食养记录吗？该操作不可恢复。',
      confirmText: '清空',
      confirmColor: '#9a3e34',
      success: (result) => {
        if (!result.confirm) {
          return
        }

        clearFoodRecords()
        this.loadRecords()

        wx.showToast({
          title: '已清空',
          icon: 'success'
        })
      }
    })
  }
})
