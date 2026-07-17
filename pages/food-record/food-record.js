const {
  formatDateKey,
  getFoodCareRecords,
  removeFoodCareRecord,
  getFoodCareStats
} = require(
  '../../utils/food-care-records.js'
)

function safeArray(value) {
  return Array.isArray(value)
    ? value
    : []
}

function safeText(value) {
  return String(
    value == null
      ? ''
      : value
  ).trim()
}

function padNumber(value) {
  return value < 10
    ? '0' + value
    : String(value)
}

function formatTime(timestamp) {
  const date =
    new Date(
      Number(timestamp) ||
      Date.now()
    )

  return [
    padNumber(
      date.getHours()
    ),
    padNumber(
      date.getMinutes()
    )
  ].join(':')
}

function buildWeekDays(records) {
  const today =
    new Date()

  const recordDateMap = {}

  safeArray(records).forEach(
    (item) => {
      const dateKey =
        safeText(
          item.dateKey
        )

      if (dateKey) {
        recordDateMap[dateKey] = true
      }
    }
  )

  const weekNames = [
    '日',
    '一',
    '二',
    '三',
    '四',
    '五',
    '六'
  ]

  const result = []

  for (
    let offset = 6;
    offset >= 0;
    offset -= 1
  ) {
    const date =
      new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate() - offset
      )

    const dateKey =
      formatDateKey(date)

    result.push({
      dateKey,
      week:
        offset === 0
          ? '今日'
          : weekNames[
              date.getDay()
            ],
      day:
        date.getDate(),
      hasRecord:
        Boolean(
          recordDateMap[dateKey]
        ),
      active:
        offset === 0
    })
  }

  return result
}

function normalizeRecordView(record) {
  const recipe =
    record.recipe || {}

  const effects =
    safeArray(
      recipe.effects
    )

  return Object.assign(
    {},
    record,
    {
      title:
        safeText(
          recipe.title
        ) ||
        '未命名药膳',

      imageUrl:
        safeText(
          recipe.imageUrl
        ),

      imageVisible:
        Boolean(
          safeText(
            recipe.imageUrl
          )
        ),

      primaryEffect:
        effects[0] ||
        safeText(
          recipe.primaryEffect
        ) ||
        '食养调理',

      effectText:
        effects.length
          ? effects
              .slice(0, 3)
              .join('、')
          : (
              safeText(
                recipe.primaryEffect
              ) ||
              '食养调理'
            ),

      timeText:
        formatTime(
          record.eatenAt
        ),

      mealText:
        [
          safeText(
            record.mealScene
          ) || '食养',
          safeText(
            record.portion
          ) || '适量'
        ].join(' · '),

      feelingText:
        '食后感受：' +
        (
          safeText(
            record.feeling
          ) ||
          '未记录'
        ),

      sourceText:
        safeText(
          record.context &&
          record.context.plan &&
          record.context.plan.name
        ) ||
        '来自膳荐方案'
    }
  )
}

Page({
  data: {
    records: [],
    selectedDateKey: '',
    weekDays: [],
    selectedRecords: [],
    monthCount: 0,
    streak: 0,
    detailVisible: false,
    currentRecord: null
  },

  onLoad() {
    this.loadRecords()
  },

  onShow() {
    this.loadRecords()
  },

  loadRecords() {
    const records =
      getFoodCareRecords()
        .map(
          normalizeRecordView
        )

    const selectedDateKey =
      this.data.selectedDateKey ||
      formatDateKey(
        new Date()
      )

    const stats =
      getFoodCareStats(
        records
      )

    const weekDays =
      buildWeekDays(
        records
      ).map(
        (item) => {
          return Object.assign(
            {},
            item,
            {
              active:
                item.dateKey ===
                selectedDateKey
            }
          )
        }
      )

    this.setData({
      records,
      selectedDateKey,
      weekDays,
      selectedRecords:
        records.filter(
          (item) => {
            return (
              item.dateKey ===
              selectedDateKey
            )
          }
        ),
      monthCount:
        stats.monthCount,
      streak:
        stats.streak
    })
  },

  selectDate(event) {
    const dateKey =
      event.currentTarget
        .dataset.dateKey

    if (!dateKey) {
      return
    }

    this.setData({
      selectedDateKey:
        dateKey
    })

    this.loadRecords()
  },

  openDetail(event) {
    const recordId =
      event.currentTarget
        .dataset.id

    const currentRecord =
      this.data.records.find(
        (item) => {
          return (
            item.id ===
            recordId
          )
        }
      )

    if (!currentRecord) {
      return
    }

    this.setData({
      currentRecord,
      detailVisible: true
    })
  },

  closeDetail() {
    this.setData({
      detailVisible: false,
      currentRecord: null
    })
  },

  stopTap() {},

  handleImageError(event) {
    const recordId =
      event.currentTarget
        .dataset.id

    const records =
      this.data.records.map(
        (item) => {
          if (
            item.id ===
            recordId
          ) {
            return Object.assign(
              {},
              item,
              {
                imageVisible: false
              }
            )
          }

          return item
        }
      )

    this.setData({
      records,
      selectedRecords:
        records.filter(
          (item) => {
            return (
              item.dateKey ===
              this.data.selectedDateKey
            )
          }
        )
    })
  },

  deleteRecord() {
    const record =
      this.data.currentRecord

    if (!record) {
      return
    }

    wx.showModal({
      title:
        '删除记录',
      content:
        '确认删除这条食养记录吗？',
      confirmText:
        '删除',
      confirmColor:
        '#a95745',
      success:
        (result) => {
          if (!result.confirm) {
            return
          }

          removeFoodCareRecord(
            record.id
          )

          this.setData({
            detailVisible: false,
            currentRecord: null
          })

          this.loadRecords()

          wx.showToast({
            title:
              '已删除',
            icon:
              'none'
          })
        }
    })
  },

  goBack() {
    wx.switchTab({
      url:
        '/pages/index/index',

      fail(error) {
        console.error(
          '返回首页失败，尝试重新打开首页：',
          error
        )

        wx.reLaunch({
          url:
            '/pages/index/index'
        })
      }
    })
  },

  goRecommend() {
    wx.switchTab({
      url:
        '/pages/recommend/recommend'
    })
  }
})
