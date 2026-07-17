const {
  getUserProfile
} = require(
  '../../utils/user-profile.js'
)

const {
  getPrescriptionPlans
} = require(
  '../../utils/my-prescription-plans.js'
)

const {
  saveFoodCareRecord
} = require(
  '../../utils/food-care-records.js'
)

const API_BASE_URL =
  'http://39.106.162.23'

const PAGE_CACHE_KEY =
  'dynamic_recommend_page_v1'

const MAX_EXCLUDED_TITLES = 20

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

function uniqueTexts(values) {
  const result = []

  safeArray(values)
    .map(safeText)
    .filter(Boolean)
    .forEach((item) => {
      if (
        result.indexOf(item)
        === -1
      ) {
        result.push(item)
      }
    })

  return result
}

function normalizePrescriptionItem(
  item
) {
  if (
    typeof item === 'string'
  ) {
    return {
      name: safeText(item),
      amount: '',
      unit: ''
    }
  }

  const source =
    item &&
    typeof item === 'object'
      ? item
      : {}

  return {
    name:
      safeText(
        source.name ||
        source.herbName
      ),

    amount:
      safeText(
        source.amount ||
        source.dose
      ),

    unit:
      safeText(
        source.unit
      )
  }
}

function normalizeRecipeIngredient(
  item
) {
  if (
    typeof item === 'string'
  ) {
    return {
      name: safeText(item),
      amount: '适量'
    }
  }

  const source =
    item &&
    typeof item === 'object'
      ? item
      : {}

  return {
    name:
      safeText(
        source.name
      ),

    amount:
      safeText(
        source.amount
      ) || '适量'
  }
}

function normalizeRecipe(
  item
) {
  const source =
    item &&
    typeof item === 'object'
      ? item
      : {}

  const effects =
    uniqueTexts(
      source.effects
    )

  const matchingIngredients =
    uniqueTexts(
      source.matchingIngredients
    )

  const suitableConstitution =
    uniqueTexts(
      source.suitableConstitution
    )

  const suitableSeason =
    uniqueTexts(
      source.suitableSeason
    )

  return {
    id:
      safeText(
        source.id
      ) || (
        'recipe_' +
        Date.now()
      ),

    title:
      safeText(
        source.title
      ),

    subtitle:
      safeText(
        source.subtitle
      ),

    whyRecommended:
      safeText(
        source.whyRecommended
      ),

    matchingIngredients,

    matchingText:
      matchingIngredients.length
        ? matchingIngredients.join('、')
        : '已结合当前药方',

    suitableConstitution,

    constitutionText:
      suitableConstitution.length
        ? suitableConstitution.join('、')
        : '结合个人体质',

    suitableSeason,

    seasonText:
      suitableSeason.length
        ? suitableSeason.join('、')
        : '四季',

    effects,

    primaryEffect:
      effects[0] ||
      '食养调理',

    secondaryEffect:
      effects[1] ||
      '',

    cookTime:
      safeText(
        source.cookTime
      ) || '约45分钟',

    ingredients:
      safeArray(
        source.ingredients
      )
        .map(
          normalizeRecipeIngredient
        )
        .filter(
          (ingredient) => {
            return Boolean(
              ingredient.name
            )
          }
        ),

    steps:
      uniqueTexts(
        source.steps
      ),

    cautions:
      uniqueTexts(
        source.cautions
      ),

    imagePrompt:
      safeText(
        source.imagePrompt
      ),

    imageUrl:
      safeText(
        source.imageUrl
      ),

    imageVisible:
      Boolean(
        safeText(
          source.imageUrl
        )
      )
  }
}

function getSeasonInfo(
  date
) {
  const month =
    date.getMonth() + 1

  const day =
    date.getDate()

  let season = '冬季'

  if (
    month >= 3 &&
    month <= 5
  ) {
    season = '春季'
  } else if (
    month >= 6 &&
    month <= 8
  ) {
    season = '夏季'
  } else if (
    month >= 9 &&
    month <= 11
  ) {
    season = '秋季'
  }

  const solarTerms = [
    [1, 5, '小寒'],
    [1, 20, '大寒'],
    [2, 4, '立春'],
    [2, 19, '雨水'],
    [3, 5, '惊蛰'],
    [3, 20, '春分'],
    [4, 4, '清明'],
    [4, 20, '谷雨'],
    [5, 5, '立夏'],
    [5, 21, '小满'],
    [6, 5, '芒种'],
    [6, 21, '夏至'],
    [7, 7, '小暑'],
    [7, 23, '大暑'],
    [8, 7, '立秋'],
    [8, 23, '处暑'],
    [9, 7, '白露'],
    [9, 23, '秋分'],
    [10, 8, '寒露'],
    [10, 23, '霜降'],
    [11, 7, '立冬'],
    [11, 22, '小雪'],
    [12, 7, '大雪'],
    [12, 22, '冬至']
  ]

  let solarTerm =
    '冬至'

  solarTerms.forEach(
    (item) => {
      const termMonth =
        item[0]

      const termDay =
        item[1]

      if (
        month > termMonth ||
        (
          month === termMonth &&
          day >= termDay
        )
      ) {
        solarTerm =
          item[2]
      }
    }
  )

  return {
    season,
    solarTerm
  }
}

function buildProfileTags(
  profile
) {
  const source =
    profile &&
    typeof profile === 'object'
      ? profile
      : {}

  const result = []

  const constitution =
    safeText(
      source.constitution ||
      source.bodyConstitution ||
      source.mainConstitution
    )

  if (constitution) {
    result.push(
      constitution
    )
  }

  safeArray(
    source.symptoms ||
    source.currentSymptoms
  )
    .map(safeText)
    .filter(Boolean)
    .slice(0, 2)
    .forEach((item) => {
      result.push(item)
    })

  if (!result.length) {
    result.push(
      '尚未完善体质'
    )
  }

  return uniqueTexts(
    result
  ).slice(0, 3)
}

function buildPlanView(
  plan
) {
  if (
    !plan ||
    typeof plan !== 'object'
  ) {
    return {
      exists: false,
      id: '',
      name: '尚未保存药方',
      text: '',
      items: [],
      herbNames: [],
      herbText: '请先完成药方审查'
    }
  }

  const items =
    safeArray(
      plan.items
    )
      .map(
        normalizePrescriptionItem
      )
      .filter(
        (item) => {
          return Boolean(
            item.name
          )
        }
      )

  const text =
    safeText(
      plan.normalizedText ||
      plan.prescriptionText ||
      plan.text
    )

  let herbNames =
    items
      .map(
        (item) => item.name
      )
      .filter(Boolean)

  if (
    !herbNames.length &&
    text
  ) {
    herbNames =
      text
        .split(
          /[、，,\n；;]+/
        )
        .map((item) => {
          return item
            .replace(
              /\d+(?:\.\d+)?\s*(?:g|克|mg|毫克|枚|片|粒|钱|两)?/gi,
              ''
            )
            .trim()
        })
        .filter(Boolean)
  }

  herbNames =
    uniqueTexts(
      herbNames
    )

  return {
    exists: true,

    id:
      safeText(
        plan.id
      ),

    name:
      safeText(
        plan.name
      ) ||
      (
        herbNames.length
          ? herbNames
              .slice(0, 3)
              .join('·') +
            '方案'
          : '当前药方'
      ),

    text,

    items,

    herbNames,

    herbText:
      herbNames.length
        ? herbNames
            .slice(0, 4)
            .join('、')
        : '已保存药方',

    updatedAt:
      Number(
        plan.updatedAt ||
        plan.createdAt ||
        0
      )
  }
}

function readWeatherContext() {
  const keys = [
    'home_weather_cache',
    'weather_cache_v1',
    'current_weather',
    'weatherData'
  ]

  let source = {}

  for (
    let index = 0;
    index < keys.length;
    index += 1
  ) {
    try {
      const value =
        wx.getStorageSync(
          keys[index]
        )

      if (
        value &&
        typeof value === 'object'
      ) {
        source =
          value.data &&
          typeof value.data === 'object'
            ? value.data
            : value

        break
      }
    } catch (error) {
      console.warn(
        '读取天气缓存失败：',
        error
      )
    }
  }

  const condition =
    safeText(
      source.condition ||
      source.weather ||
      source.text ||
      source.weatherText
    )

  const temperature =
    safeText(
      source.temperature ||
      source.temp ||
      source.currentTemp ||
      source.temperatureNow
    )

  const weatherText = [
    condition,
    temperature
      ? temperature + (
          temperature.indexOf('℃')
          === -1
            ? '℃'
            : ''
        )
      : ''
  ]
    .filter(Boolean)
    .join(' ')

  return {
    condition,
    temperature,
    weatherText
  }
}

function createSimpleHash(
  value
) {
  const text =
    safeText(value)

  let hash = 0

  for (
    let index = 0;
    index < text.length;
    index += 1
  ) {
    hash = (
      (
        hash << 5
      ) - hash
      + text.charCodeAt(index)
    ) | 0
  }

  return String(
    Math.abs(hash)
  )
}

function buildContextSignature(
  plan,
  profile,
  seasonInfo
) {
  return createSimpleHash(
    [
      plan.id,
      plan.updatedAt,
      plan.text,
      safeText(
        profile.constitution
      ),
      seasonInfo.season
    ].join('|')
  )
}

function normalizeApiError(
  response
) {
  const body =
    response &&
    response.data &&
    typeof response.data === 'object'
      ? response.data
      : {}

  return (
    safeText(
      body.detail
    ) ||
    safeText(
      body.message
    ) ||
    (
      '请求失败（HTTP ' +
      (
        response &&
        response.statusCode
          ? response.statusCode
          : '未知'
      ) +
      '）'
    )
  )
}

Page({
  data: {
    seasonInfo: {
      season: '',
      solarTerm: ''
    },

    weather: {
      condition: '',
      temperature: '',
      weatherText: ''
    },

    profile: {},

    profileCompleted: false,

    profileTags: [
      '尚未完善体质'
    ],

    currentPlan: {
      exists: false,
      id: '',
      name: '尚未保存药方',
      text: '',
      items: [],
      herbNames: [],
      herbText: '请先完成药方审查'
    },

    contextSignature: '',

    currentRecipe: null,

    summary: '',

    disclaimer:
      '推荐仅用于日常食养参考，不能替代医生、药师或营养师的专业意见。',

    recommendationId: '',

    generatedTitles: [],

    generating: false,

    loadingStage:
      '正在辨析药方与体质',

    errorText: '',

    detailVisible: false,

    recordSheetVisible: false,

    recordDraft: {
      mealScene: '午餐',
      portion: '适量',
      feeling: '舒服',
      note: ''
    }
  },

  onLoad() {
    this.loadPageContext()
  },

  onShow() {
    if (
      !this.data.generating
    ) {
      this.loadPageContext()
    }
  },

  onUnload() {
    this.clearLoadingTimer()
  },

  loadPageContext() {
    let profile = {}
    let plans = []

    try {
      profile =
        getUserProfile() || {}
    } catch (error) {
      console.error(
        '读取用户档案失败：',
        error
      )
    }

    try {
      plans =
        getPrescriptionPlans() || []
    } catch (error) {
      console.error(
        '读取药方方案失败：',
        error
      )
    }

    const seasonInfo =
      getSeasonInfo(
        new Date()
      )

    const weather =
      readWeatherContext()

    const currentPlan =
      buildPlanView(
        plans[0] || null
      )

    const contextSignature =
      buildContextSignature(
        currentPlan,
        profile,
        seasonInfo
      )

    const oldSignature =
      this.data.contextSignature

    this.setData({
      profile,

      profileCompleted:
        Boolean(
          profile.completed
        ),

      profileTags:
        buildProfileTags(
          profile
        ),

      seasonInfo,

      weather,

      currentPlan,

      contextSignature
    })

    if (
      !oldSignature ||
      oldSignature !==
      contextSignature
    ) {
      this.restorePageCache(
        contextSignature
      )
    }
  },

  restorePageCache(
    contextSignature
  ) {
    try {
      const cache =
        wx.getStorageSync(
          PAGE_CACHE_KEY
        )

      if (
        !cache ||
        cache.contextSignature
        !== contextSignature
      ) {
        this.setData({
          currentRecipe: null,
          summary: '',
          recommendationId: '',
          generatedTitles: [],
          errorText: '',
          detailVisible: false,
          recordSheetVisible: false
        })

        return
      }

      const recipe =
        cache.currentRecipe
          ? normalizeRecipe(
              cache.currentRecipe
            )
          : null

      this.setData({
        currentRecipe:
          recipe &&
          recipe.title
            ? recipe
            : null,

        summary:
          safeText(
            cache.summary
          ),

        disclaimer:
          safeText(
            cache.disclaimer
          ) ||
          this.data.disclaimer,

        recommendationId:
          safeText(
            cache.recommendationId
          ),

        generatedTitles:
          uniqueTexts(
            cache.generatedTitles
          ).slice(
            -MAX_EXCLUDED_TITLES
          ),

        errorText: '',
        detailVisible: false,
        recordSheetVisible: false
      })
    } catch (error) {
      console.warn(
        '恢复推荐页缓存失败：',
        error
      )
    }
  },

  savePageCache() {
    try {
      wx.setStorageSync(
        PAGE_CACHE_KEY,
        {
          contextSignature:
            this.data.contextSignature,

          currentRecipe:
            this.data.currentRecipe,

          summary:
            this.data.summary,

          disclaimer:
            this.data.disclaimer,

          recommendationId:
            this.data.recommendationId,

          generatedTitles:
            this.data.generatedTitles,

          savedAt:
            Date.now()
        }
      )
    } catch (error) {
      console.warn(
        '保存推荐页缓存失败：',
        error
      )
    }
  },

  buildRequestPayload() {
    const plan =
      this.data.currentPlan

    const profile =
      this.data.profile || {}

    return {
      prescriptionText:
        plan.text,

      herbs:
        plan.items,

      userProfile: {
        constitution:
          safeText(
            profile.constitution ||
            profile.bodyConstitution ||
            profile.mainConstitution
          ),

        symptoms:
          safeArray(
            profile.symptoms ||
            profile.currentSymptoms
          ),

        foodPreferences:
          safeArray(
            profile.foodPreferences ||
            profile.dietaryPreferences ||
            profile.preferences
          ),

        allergies:
          safeArray(
            profile.allergies
          ),

        diseases:
          safeArray(
            profile.diseases ||
            profile.chronicDiseases
          ),

        pregnancyStatus:
          safeText(
            profile.pregnancyStatus
          )
      },

      season:
        this.data.seasonInfo.season,

      weather: {
        condition:
          this.data.weather.condition,

        temperature:
          this.data.weather.temperature
      },

      savedPlans: [],

      excludeTitles:
        this.data.generatedTitles
          .slice(
            -MAX_EXCLUDED_TITLES
          ),

      generateImages: true,

      maxImages: 1
    }
  },

  generateRecipe() {
    if (
      this.data.generating
    ) {
      return
    }

    if (
      !this.data.currentPlan.exists
    ) {
      this.goAudit()
      return
    }

    if (
      !this.data.currentPlan.text &&
      !this.data.currentPlan.items.length
    ) {
      wx.showToast({
        title:
          '当前药方内容为空',
        icon:
          'none'
      })

      return
    }

    this.startLoadingTimer()

    this.setData({
      generating: true,
      errorText: '',
      detailVisible: false,
      loadingStage:
        '正在辨析药方与体质'
    })

    wx.request({
      url:
        API_BASE_URL +
        '/api/recommend/generate',

      method:
        'POST',

      timeout:
        300000,

      header: {
        'Content-Type':
          'application/json'
      },

      data:
        this.buildRequestPayload(),

      success:
        (response) => {
          const body =
            response.data || {}

          if (
            response.statusCode < 200 ||
            response.statusCode >= 300 ||
            Number(
              body.code
            ) !== 0
          ) {
            this.handleGenerateFailure(
              normalizeApiError(
                response
              )
            )

            return
          }

          const result =
            body.data &&
            typeof body.data === 'object'
              ? body.data
              : {}

          const rawRecipe =
            safeArray(
              result.recipePlans
            )[0]

          const recipe =
            normalizeRecipe(
              rawRecipe
            )

          if (
            !recipe.title
          ) {
            this.handleGenerateFailure(
              'Agent没有返回有效药膳方案'
            )

            return
          }

          const generatedTitles =
            uniqueTexts(
              this.data.generatedTitles
                .concat(
                  recipe.title
                )
            )
              .slice(
                -MAX_EXCLUDED_TITLES
              )

          this.clearLoadingTimer()

          this.setData({
            currentRecipe:
              recipe,

            summary:
              safeText(
                result.summary
              ),

            disclaimer:
              safeText(
                result.disclaimer
              ) ||
              this.data.disclaimer,

            recommendationId:
              safeText(
                result.recommendationId
              ),

            generatedTitles,

            generating:
              false,

            loadingStage:
              '正在辨析药方与体质',

            errorText:
              '',

            recordSheetVisible:
              false
          })

          this.savePageCache()
        },

      fail:
        (error) => {
          this.handleGenerateFailure(
            safeText(
              error &&
              error.errMsg
            ) ||
            '动态药膳接口连接失败'
          )
        }
    })
  },

  startLoadingTimer() {
    this.clearLoadingTimer()

    this.loadingTimers = [
      setTimeout(
        () => {
          this.setData({
            loadingStage:
              '正在构思一方一膳'
          })
        },
        5000
      ),

      setTimeout(
        () => {
          this.setData({
            loadingStage:
              '正在绘制药膳成图'
          })
        },
        15000
      ),

      setTimeout(
        () => {
          this.setData({
            loadingStage:
              '正在收束食材与做法'
          })
        },
        32000
      )
    ]
  },

  clearLoadingTimer() {
    safeArray(
      this.loadingTimers
    ).forEach(
      (timer) => {
        clearTimeout(timer)
      }
    )

    this.loadingTimers = []
  },

  handleGenerateFailure(
    message
  ) {
    this.clearLoadingTimer()

    this.setData({
      generating: false,
      loadingStage:
        '正在辨析药方与体质',
      errorText:
        safeText(message) ||
        '药膳生成失败，请稍后重试'
    })

    wx.showToast({
      title:
        '生成失败',
      icon:
        'none'
    })
  },

  handleImageError() {
    if (
      !this.data.currentRecipe
    ) {
      return
    }

    this.setData({
      'currentRecipe.imageVisible':
        false
    })
  },

  openDetail() {
    if (
      !this.data.currentRecipe ||
      this.data.generating
    ) {
      return
    }

    this.setData({
      detailVisible: true
    })
  },

  closeDetail() {
    this.setData({
      detailVisible: false
    })
  },

  stopModalTap() {},

  openRecordSheet() {
    if (
      !this.data.currentRecipe ||
      this.data.generating
    ) {
      return
    }

    this.setData({
      detailVisible: false,
      recordSheetVisible: true,
      recordDraft: {
        mealScene: '午餐',
        portion: '适量',
        feeling: '舒服',
        note: ''
      }
    })
  },

  closeRecordSheet() {
    this.setData({
      recordSheetVisible: false
    })
  },

  selectRecordOption(event) {
    const group =
      event.currentTarget
        .dataset.group

    const value =
      event.currentTarget
        .dataset.value

    if (
      !group ||
      !value
    ) {
      return
    }

    this.setData({
      [
        'recordDraft.' +
        group
      ]:
        value
    })
  },

  onRecordNoteInput(event) {
    this.setData({
      'recordDraft.note':
        event.detail.value
    })
  },

  saveCurrentFoodRecord() {
    const recipe =
      this.data.currentRecipe

    if (!recipe) {
      return
    }

    try {
      const record =
        saveFoodCareRecord({
          recipe,
          mealScene:
            this.data.recordDraft
              .mealScene,
          portion:
            this.data.recordDraft
              .portion,
          feeling:
            this.data.recordDraft
              .feeling,
          note:
            this.data.recordDraft
              .note,
          context: {
            recommendationId:
              this.data.recommendationId,
            summary:
              this.data.summary,
            disclaimer:
              this.data.disclaimer,
            plan:
              this.data.currentPlan,
            profile:
              this.data.profile,
            seasonInfo:
              this.data.seasonInfo,
            weather:
              this.data.weather
          }
        })

      this.setData({
        recordSheetVisible:
          false
      })

      wx.showModal({
        title:
          '已记入今日食养',
        content:
          record.recipe.title +
          ' 已保存到食养记录。',
        cancelText:
          '继续看看',
        confirmText:
          '查看记录',
        confirmColor:
          '#2f694e',
        success:
          (result) => {
            if (
              result.confirm
            ) {
              wx.navigateTo({
                url:
                  '/pages/food-record/food-record'
              })
            }
          }
      })
    } catch (error) {
      wx.showToast({
        title:
          error.message ||
          '保存失败',
        icon:
          'none'
      })
    }
  },

  goProfile() {
    wx.navigateTo({
      url:
        '/pages/profile/profile'
    })
  },

  goAudit() {
    wx.switchTab({
      url:
        '/pages/audit/audit'
    })
  }
})
