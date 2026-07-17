console.log('INDEX_ORIGINAL_LAYOUT_WEATHER_V10 已加载')

const API_BASE_URL = 'http://39.106.162.23'

const WEATHER_CACHE_KEY = 'home_weather_cache'
const WEATHER_CACHE_DURATION = 30 * 60 * 1000

const {
  getUserProfile
} = require(
  '../../utils/user-profile.js'
)

/*
 * 推荐食谱图片还未全部完成时保持 false，
 * 页面会显示原布局的图片占位区域。
 *
 * 图片全部放入 images/recommendations 后，
 * 修改为 true。
 */
const RECIPE_IMAGE_ENABLED = true

const RECOMMENDATIONS = require(
  '../../data/recommendation-recipes.js'
)

const CLASSIC_DAILY_TIPS = require(
  '../../data/classic-daily-tips.js'
)

/*
 * 二十四节气近似日期。
 * 用于课程小程序的推荐匹配。
 */
const SOLAR_TERMS = [
  { key: 105, name: '小寒' },
  { key: 120, name: '大寒' },

  { key: 204, name: '立春' },
  { key: 219, name: '雨水' },
  { key: 305, name: '惊蛰' },
  { key: 320, name: '春分' },
  { key: 404, name: '清明' },
  { key: 420, name: '谷雨' },

  { key: 505, name: '立夏' },
  { key: 521, name: '小满' },
  { key: 605, name: '芒种' },
  { key: 621, name: '夏至' },
  { key: 707, name: '小暑' },
  { key: 723, name: '大暑' },

  { key: 807, name: '立秋' },
  { key: 823, name: '处暑' },
  { key: 907, name: '白露' },
  { key: 923, name: '秋分' },
  { key: 1008, name: '寒露' },
  { key: 1023, name: '霜降' },

  { key: 1107, name: '立冬' },
  { key: 1122, name: '小雪' },
  { key: 1207, name: '大雪' },
  { key: 1221, name: '冬至' }
]

const SPRING_TERMS = [
  '立春',
  '雨水',
  '惊蛰',
  '春分',
  '清明',
  '谷雨'
]

const SUMMER_TERMS = [
  '立夏',
  '小满',
  '芒种',
  '夏至',
  '小暑',
  '大暑'
]

const AUTUMN_TERMS = [
  '立秋',
  '处暑',
  '白露',
  '秋分',
  '寒露',
  '霜降'
]

function padNumber(value) {
  return value < 10
    ? `0${value}`
    : String(value)
}

function getDateKey(date) {
  return [
    date.getFullYear(),
    padNumber(date.getMonth() + 1),
    padNumber(date.getDate())
  ].join('-')
}

function getCurrentSolarTerm(date) {
  const currentKey =
    (date.getMonth() + 1) * 100 +
    date.getDate()

  let currentTerm = '冬至'

  for (
    let index = 0;
    index < SOLAR_TERMS.length;
    index += 1
  ) {
    const term = SOLAR_TERMS[index]

    if (currentKey >= term.key) {
      currentTerm = term.name
    } else {
      break
    }
  }

  return currentTerm
}

function getSeasonBySolarTerm(solarTerm) {
  if (
    SPRING_TERMS.indexOf(solarTerm) !== -1
  ) {
    return 'spring'
  }

  if (
    SUMMER_TERMS.indexOf(solarTerm) !== -1
  ) {
    return 'summer'
  }

  if (
    AUTUMN_TERMS.indexOf(solarTerm) !== -1
  ) {
    return 'autumn'
  }

  return 'winter'
}

function normalizeWeatherTags(weather) {
  if (!weather) {
    return []
  }

  const tags = []

  const text = String(
    weather.text || ''
  )

  const temperature = Number(
    weather.temp
  )

  const humidity = Number(
    weather.humidity
  )

  const windScale = parseFloat(
    weather.windScale
  )

  if (text.indexOf('雨') !== -1) {
    tags.push('rain')
  }

  if (text.indexOf('雪') !== -1) {
    tags.push('snow')
  }

  if (text.indexOf('晴') !== -1) {
    tags.push('sunny')
  }

  if (
    text.indexOf('云') !== -1 ||
    text.indexOf('阴') !== -1
  ) {
    tags.push('cloudy')
  }

  if (
    text.indexOf('雾') !== -1 ||
    text.indexOf('霾') !== -1
  ) {
    tags.push('fog')
  }

  if (!Number.isNaN(temperature)) {
    if (temperature >= 30) {
      tags.push('hot')
    } else if (temperature <= 8) {
      tags.push('cold')
    } else if (temperature <= 16) {
      tags.push('cool')
    } else {
      tags.push('warm')
    }
  }

  if (
    !Number.isNaN(humidity) &&
    humidity >= 70
  ) {
    tags.push('humid')
  }

  if (
    !Number.isNaN(humidity) &&
    humidity <= 35
  ) {
    tags.push('dry')
  }

  if (
    !Number.isNaN(windScale) &&
    windScale >= 5
  ) {
    tags.push('windy')
  }

  return tags.filter(
    (tag, index, list) => {
      return list.indexOf(tag) === index
    }
  )
}

function buildHomeContext(date, weather) {
  const solarTerm =
    getCurrentSolarTerm(date)

  const season =
    getSeasonBySolarTerm(solarTerm)

  const weatherTags =
    normalizeWeatherTags(weather)

  const displayParts = [
    solarTerm
  ]

  if (
    weather &&
    weather.text
  ) {
    displayParts.push(
      weather.text
    )
  }

  if (
    weather &&
    weather.temp !== null &&
    weather.temp !== undefined &&
    weather.temp !== ''
  ) {
    displayParts.push(
      `${weather.temp}℃`
    )
  }

  return {
    dateKey: getDateKey(date),
    solarTerm,
    season,
    weather: weather || null,
    weatherTags,
    displayText:
      displayParts.join(' · ')
  }
}

function hashString(value) {
  let hash = 0

  for (
    let index = 0;
    index < value.length;
    index += 1
  ) {
    hash =
      (
        hash * 31 +
        value.charCodeAt(index)
      ) | 0
  }

  return Math.abs(hash)
}

function calculateScore(
  item,
  context,
  type
) {
  let score = Number(
    item.priority || 0
  )

  const seasons =
    item.seasons || []

  const solarTerms =
    item.solarTerms || []

  const weatherTags =
    item.weatherTags || []

  const solarTermWeight =
    type === 'tip'
      ? 140
      : 80

  if (
    solarTerms.indexOf(
      context.solarTerm
    ) !== -1
  ) {
    score += solarTermWeight
  }

  if (
    seasons.indexOf(
      context.season
    ) !== -1
  ) {
    score += 35
  }

  let matchedWeatherCount = 0

  weatherTags.forEach((tag) => {
    if (
      context.weatherTags.indexOf(tag) !==
      -1
    ) {
      matchedWeatherCount += 1
    }
  })

  score +=
    matchedWeatherCount * 55

  if (
    weatherTags.length > 0 &&
    matchedWeatherCount === 0
  ) {
    score -= 10
  }

  return score
}

function rankDailyItems(
  items,
  context,
  type
) {
  return items
    .map((item) => {
      return {
        item,

        score:
          calculateScore(
            item,
            context,
            type
          ),

        randomOrder:
          hashString(
            [
              context.dateKey,
              type,
              item.id
            ].join('-')
          )
      }
    })
    .sort((left, right) => {
      if (
        right.score !== left.score
      ) {
        return (
          right.score -
          left.score
        )
      }

      return (
        left.randomOrder -
        right.randomOrder
      )
    })
    .map((record) => record.item)
}

function normalizeRecipes(recipes) {
  return recipes.map(
    (recipe) => {
      const image =
        RECIPE_IMAGE_ENABLED
          ? (
              recipe.image ||
              (
                '/images/recommendations/' +
                recipe.id +
                '.jpg'
              )
            )
          : ''

      return Object.assign(
        {},
        recipe,
        {
          image
        }
      )
    }
  )
}

Page({
  data: {
    searchKeyword: '',

    isLoading: false,

    userProfile: null,

    profileCompleted: false,


    /*
     * 原“今日宜养生”的位置，
     * 现在仅显示节气、天气和温度。
     */
    weatherDisplay:
      '正在获取天气',

    bannerList: [],

      statusList: [
        {
          key: 'constitution',
          label: '体质',
          value: '待完善'
        },
        {
          key: 'symptom',
          label: '症状',
          value: '待完善'
        },
        {
          key: 'season',
          label: '季节',
          value: '正在判断'
        },
        {
          key: 'preference',
          label: '食材偏好',
          value: '待完善'
        }
      ],

    /*
     * 春夏秋冬图片均位于 images 文件夹。
     */
    seasonList: [
      {
        id: 1,
        key: 'spring',
        name: '春',
        sub: '养肝',
        descLine1: '疏肝理气，',
        descLine2: '养阳护肝',
        image: '/images/spring.jpg'
      },
      {
        id: 2,
        key: 'summer',
        name: '夏',
        sub: '养心',
        descLine1: '清心养心，',
        descLine2: '消暑益气',
        image: '/images/summer.jpg'
      },
      {
        id: 3,
        key: 'autumn',
        name: '秋',
        sub: '养肺',
        descLine1: '润肺生津，',
        descLine2: '滋阴敛燥',
        image: '/images/autumn.jpg'
      },
      {
        id: 4,
        key: 'winter',
        name: '冬',
        sub: '养肾',
        descLine1: '温补肾阳，',
        descLine2: '藏精养阴',
        image: '/images/winter.jpg'
      }
    ],

    tipList:
      CLASSIC_DAILY_TIPS.slice(
        0,
        6
      ),

    currentTipIndex: 0,

    currentTip:
      CLASSIC_DAILY_TIPS[0] || {
        content:
          '饮食有节，起居有常，顺应四时而养。',
        source:
          '《黄帝内经·素问》'
      }
  },

  loadUserProfile() {
    const profile =
      getUserProfile()
  
    const symptomText =
      profile.symptoms.length
        ? profile.symptoms
            .slice(0, 2)
            .join('、')
        : '待完善'
  
    const preferenceText =
      profile.foodPreferences.length
        ? profile.foodPreferences
            .slice(0, 2)
            .join('、')
        : '待完善'
  
    const newStatusList =
      this.data.statusList.map(
        (item) => {
          if (
            item.key ===
            'constitution'
          ) {
            return Object.assign(
              {},
              item,
              {
                value:
                  profile.constitution ||
                  '待完善'
              }
            )
          }
  
          if (
            item.key ===
            'symptom'
          ) {
            return Object.assign(
              {},
              item,
              {
                value: symptomText
              }
            )
          }
  
          if (
            item.key ===
            'preference'
          ) {
            return Object.assign(
              {},
              item,
              {
                value:
                  preferenceText
              }
            )
          }
  
          return item
        }
      )
  
    this.setData({
      userProfile: profile,
  
      profileCompleted:
        profile.completed,
  
      statusList:
        newStatusList
    })
  
    console.log(
      '首页读取用户档案：',
      profile
    )
  },

  goProfile() {
    wx.navigateTo({
      url: '/pages/profile/profile',
  
      fail(error) {
        console.error(
          '打开体质档案失败：',
          error
        )
  
        wx.showToast({
          title: '档案页面打开失败',
          icon: 'none'
        })
      }
    })
  },

  onLoad() {
    console.log(
      '首页 onLoad 已执行'
    )

    this.loadDailyHomeContent()
  },

  onShow() {
    this.loadUserProfile()
  },

  onPullDownRefresh() {
    this.loadDailyHomeContent(true)
  },

  loadDailyHomeContent(forceRefresh) {
    if (this.data.isLoading) {
      return
    }

    this.setData({
      isLoading: true
    })

    if (forceRefresh) {
      wx.removeStorageSync(
        WEATHER_CACHE_KEY
      )
    }

    this.getCachedWeather()
      .then((weather) => {
        console.log(
          '使用天气缓存：',
          weather
        )

        this.applyDailyContent(weather)
        this.finishLoading()
      })
      .catch((cacheError) => {
        console.log(
          '天气缓存不可用：',
          cacheError.message
        )

        this.requestCurrentWeather()
          .then((weather) => {
            console.log(
              '实时天气获取成功：',
              weather
            )

            this.saveWeatherCache(
              weather
            )

            this.applyDailyContent(
              weather
            )

            this.finishLoading()
          })
          .catch((weatherError) => {
            console.warn(
              '天气获取失败，使用节气推荐：',
              weatherError
            )

            this.applyDailyContent(null)
            this.finishLoading()
          })
      })
  },

  finishLoading() {
    this.setData({
      isLoading: false
    })

    wx.stopPullDownRefresh()
  },

  requestCurrentWeather() {
    return new Promise(
      (resolve, reject) => {
        wx.getLocation({
          type: 'gcj02',

          success: (location) => {
            console.log(
              '当前位置获取成功：',
              {
                latitude:
                  location.latitude,
                longitude:
                  location.longitude
              }
            )

            wx.request({
              url:
                `${API_BASE_URL}/api/home/weather`,

              method: 'GET',

              timeout: 20000,

              data: {
                latitude:
                  location.latitude,
                longitude:
                  location.longitude
              },

              success: (response) => {
                console.log(
                  '天气接口响应：',
                  response
                )

                if (
                  response.statusCode ===
                    200 &&
                  response.data &&
                  Number(
                    response.data.code
                  ) === 0
                ) {
                  resolve(
                    response.data.data
                  )

                  return
                }

                let message =
                  `天气接口异常：${response.statusCode}`

                if (
                  response.data &&
                  response.data.message
                ) {
                  message =
                    response.data.message
                }

                reject(
                  new Error(message)
                )
              },

              fail: (error) => {
                console.error(
                  '天气接口请求失败：',
                  error
                )

                reject(error)
              }
            })
          },

          fail: (error) => {
            console.warn(
              '位置获取失败：',
              error
            )

            reject(error)
          }
        })
      }
    )
  },

  getCachedWeather() {
    return new Promise(
      (resolve, reject) => {
        const cache =
          wx.getStorageSync(
            WEATHER_CACHE_KEY
          )

        const cacheValid =
          cache &&
          cache.data &&
          cache.updatedAt &&
          Date.now() -
            cache.updatedAt <
            WEATHER_CACHE_DURATION

        if (cacheValid) {
          resolve(cache.data)
          return
        }

        reject(
          new Error(
            '天气缓存不存在或已过期'
          )
        )
      }
    )
  },

  saveWeatherCache(weather) {
    const cache = {
      data: weather,
      updatedAt: Date.now()
    }

    wx.setStorageSync(
      WEATHER_CACHE_KEY,
      cache
    )

    console.log(
      '天气缓存写入成功：',
      cache
    )
  },

  applyDailyContent(weather) {
    const context =
      buildHomeContext(
        new Date(),
        weather
      )

    const rankedRecipes =
      rankDailyItems(
        RECOMMENDATIONS,
        context,
        'recipe'
      )

    const rankedTips =
      rankDailyItems(
        CLASSIC_DAILY_TIPS,
        context,
        'tip'
      )

    const selectedRecipes =
      normalizeRecipes(
        rankedRecipes.slice(
          0,
          5
        )
      )

    const selectedTips =
      rankedTips.slice(
        0,
        6
      )

    const seasonNameMap = {
      spring: '春季',
      summer: '夏季',
      autumn: '秋季',
      winter: '冬季'
    }

    const preferenceMap = {
      spring: '清和为主',
      summer: '清补为主',
      autumn: '滋润为主',
      winter: '温补为主'
    }

    const newStatusList =
      this.data.statusList.map(
        (item) => {
          if (
            item.key === 'season'
          ) {
            return Object.assign(
              {},
              item,
              {
                value:
                  seasonNameMap[
                    context.season
                  ]
              }
            )
          }

          if (
            item.key ===
            'preference'
          ) {
            const profile =
              this.data.userProfile || {}
          
            const preferences =
              Array.isArray(
                profile.foodPreferences
              )
                ? profile.foodPreferences
                : []
          
            return Object.assign(
              {},
              item,
              {
                value:
                  preferences.length
                    ? preferences
                        .slice(0, 2)
                        .join('、')
                    : preferenceMap[
                        context.season
                      ]
              }
            )
          }

          return item
        }
      )

    this.homeContext = context

    this.setData({
      weatherDisplay:
        context.displayText,

      bannerList:
        selectedRecipes,

      statusList:
        newStatusList,

      tipList:
        selectedTips,

      currentTipIndex: 0,

      currentTip:
        selectedTips[0] ||
        CLASSIC_DAILY_TIPS[0]
    })

    console.log(
      '今日食养上下文：',
      context
    )

    console.log(
      '今日推荐列表：',
      selectedRecipes
    )

    console.log(
      '今日典籍食养列表：',
      selectedTips
    )
  },

  refreshDailyContent() {
    this.loadDailyHomeContent(true)
  },

  onBannerImageError(event) {
    const index = Number(
      event.currentTarget
        .dataset.index
    )

    if (Number.isNaN(index)) {
      return
    }

    const recipe =
      this.data.bannerList[index] || {}

    console.error(
      '首页推荐图片加载失败：',
      {
        index,
        title: recipe.title || '',
        image: recipe.image || '',
        detail: event.detail
      }
    )
  },

  onBannerImageLoad(event) {
    const index = Number(
      event.currentTarget
        .dataset.index
    )

    const recipe =
      this.data.bannerList[index] || {}

    console.log(
      '首页推荐图片加载成功：',
      {
        index,
        title: recipe.title || '',
        image: recipe.image || ''
      }
    )
  },

  onSearchInput(event) {
    this.setData({
      searchKeyword:
        event.detail.value
    })
  },

  onSearchConfirm(event) {
    this.searchRecipes(
      event.detail.value
    )
  },
  
  onSearchTap() {
    this.searchRecipes(
      this.data.searchKeyword
    )
  },
  
  searchRecipes(keyword) {
    const value = String(
      keyword || ''
    ).trim()
  
    if (!value) {
      wx.showToast({
        title: '请输入搜索内容',
        icon: 'none'
      })
  
      return
    }
  
    if (value.length > 200) {
      wx.showToast({
        title: '搜索内容不能超过200字',
        icon: 'none'
      })
  
      return
    }
  
    wx.navigateTo({
      url:
        '/pages/search-result/search-result' +
        '?keyword=' +
        encodeURIComponent(value),
  
      fail(error) {
        console.error(
          '跳转搜索结果页失败：',
          error
        )
  
        wx.showToast({
          title: '搜索页面打开失败',
          icon: 'none'
        })
      }
    })
  },
  

  showRecipeDetail(event) {
    const recipeId =
      event.currentTarget.dataset.id

    const recipe =
      this.data.bannerList.find(
        (item) => {
          return item.id === recipeId
        }
      )

    if (!recipe) {
      return
    }

    const ingredients =
      recipe.ingredients &&
      recipe.ingredients.length
        ? recipe.ingredients.join('、')
        : '暂无详细食材'

    wx.showModal({
      title: recipe.title,

      content: [
        recipe.desc || '',
        '',
        `主要食材：${ingredients}`,
        `制作时间：${recipe.duration || '时间适中'}`,
        `制作难度：${recipe.difficulty || '简单'}`,
        '',
        `食用提示：${recipe.notice || '请根据个人情况适量食用。'}`
      ].join('\n'),

      showCancel: false,

      confirmText: '知道了'
    })
  },

  refreshTip() {
    const tipList =
      this.data.tipList || []

    if (!tipList.length) {
      return
    }

    let nextIndex =
      this.data.currentTipIndex + 1

    if (
      nextIndex >= tipList.length
    ) {
      nextIndex = 0
    }

    this.setData({
      currentTipIndex:
        nextIndex,

      currentTip:
        tipList[nextIndex]
    })
  },

  goMine() {
    wx.switchTab({
      url: '/pages/mine/mine'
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

  goHerbBook() {
    console.log(
      '点击进入本草图鉴'
    )
  
    wx.navigateTo({
      url:
        '/pages/herb-book/herb-book',
  
      success() {
        console.log(
          '本草图鉴跳转成功'
        )
      },
  
      fail(error) {
        console.error(
          '本草图鉴跳转失败：',
          error
        )
  
        wx.showModal({
          title:
            '本草图鉴打开失败',
  
          content:
            error.errMsg ||
            '请检查页面注册和文件路径',
  
          showCancel:
            false
        })
      }
    })
  },

  openSeason(event) {
    const season =
      event &&
      event.currentTarget &&
      event.currentTarget.dataset
        ? event.currentTarget.dataset.season
        : 'auto'

    this.goSeasonNetwork(season || 'auto')
  },

  showAllSeasons() {
    this.goSeasonNetwork('auto')
  },

  goSeasonNetwork(season) {
    const safeSeason =
      season || 'auto'

    wx.navigateTo({
      url:
        '/pages/season-network/season-network?season=' +
        safeSeason,

      fail(error) {
        console.error(
          '打开四时安养失败：',
          error
        )

        wx.showToast({
          title: '页面打开失败',
          icon: 'none'
        })
      }
    })
  }
})
