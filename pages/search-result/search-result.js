const API_BASE_URL =
  'http://39.106.162.23'

function normalizeArray(value) {
  if (Array.isArray(value)) {
    return value.filter(Boolean)
  }

  if (
    typeof value === 'string' &&
    value.trim()
  ) {
    return [value.trim()]
  }

  return []
}

function normalizeIngredients(value) {
  if (!Array.isArray(value)) {
    return []
  }

  return value
    .map((item) => {
      if (
        typeof item === 'string'
      ) {
        return {
          name: item,
          amount: ''
        }
      }

      if (
        item &&
        typeof item === 'object'
      ) {
        return {
          name:
            item.name ||
            item.ingredient ||
            '食材',

          amount:
            item.amount ||
            item.dosage ||
            ''
        }
      }

      return null
    })
    .filter(Boolean)
}

function normalizeRecommendations(value) {
  if (!Array.isArray(value)) {
    return []
  }

  return value
    .map((item) => {
      if (
        typeof item === 'string'
      ) {
        return {
          title: item,
          description: ''
        }
      }

      if (
        item &&
        typeof item === 'object'
      ) {
        return {
          title:
            item.title ||
            item.name ||
            '食养建议',

          description:
            item.description ||
            item.desc ||
            item.content ||
            ''
        }
      }

      return null
    })
    .filter(Boolean)
}

Page({
  data: {
    query: '',

    inputValue: '',

    status: 'loading',

    errorMessage: '',

    result: {
      title: '',
      category: '',
      summary: '',
      keywords: [],
      benefits: [],
      suitable: [],
      ingredients: [],
      steps: [],
      recommendations: [],
      cautions: [],
      medicalNotice: ''
    }
  },

  onLoad(options) {
    let keyword = ''

    try {
      keyword = decodeURIComponent(
        options.keyword || ''
      )
    } catch (error) {
      keyword =
        options.keyword || ''
    }

    keyword = String(keyword).trim()

    this.setData({
      query: keyword,
      inputValue: keyword
    })

    if (!keyword) {
      this.setData({
        status: 'error',
        errorMessage:
          '没有获取到搜索内容，请返回后重新输入。'
      })

      return
    }

    this.requestLlmAnswer()
  },

  onInput(event) {
    this.setData({
      inputValue:
        event.detail.value
    })
  },

  onSearchConfirm(event) {
    const value = String(
      event.detail.value || ''
    ).trim()

    this.startNewSearch(value)
  },

  onSearchTap() {
    const value = String(
      this.data.inputValue || ''
    ).trim()

    this.startNewSearch(value)
  },

  startNewSearch(value) {
    if (!value) {
      wx.showToast({
        title: '请输入搜索内容',
        icon: 'none'
      })

      return
    }

    if (value.length > 60) {
      wx.showToast({
        title: '搜索内容请控制在60字以内',
        icon: 'none'
      })

      return
    }

    this.setData({
      query: value,
      inputValue: value
    })

    this.requestLlmAnswer()
  },

  requestLlmAnswer() {
    if (!this.data.query) {
      return
    }

    this.setData({
      status: 'loading',
      errorMessage: ''
    })

    wx.request({
      url:
        `${API_BASE_URL}/api/search/llm`,

      method: 'POST',

      timeout: 90000,

      header: {
        'content-type':
          'application/json'
      },

      data: {
        query: this.data.query
      },

      success: (response) => {
        console.log(
          'AI搜索接口响应：',
          response
        )

        if (
          response.statusCode !== 200
        ) {
          this.showError(
            `服务器请求失败：${response.statusCode}`
          )

          return
        }

        if (
          !response.data ||
          Number(
            response.data.code
          ) !== 0
        ) {
          this.showError(
            response.data &&
            response.data.message
              ? response.data.message
              : 'AI 暂时没有返回结果'
          )

          return
        }

        const result =
          this.normalizeResult(
            response.data.data
          )

        this.setData({
          result,
          status: 'success'
        })
      },

      fail: (error) => {
        console.error(
          'LLM 搜索请求失败：',
          error
        )

        this.showError(
          '网络连接失败，请稍后重新查询。'
        )
      }
    })
  },

  normalizeResult(rawData) {
    const raw =
      rawData &&
      typeof rawData === 'object'
        ? rawData
        : {}

    return {
      title:
        raw.title ||
        this.data.query,

      category:
        raw.category ||
        '食养知识',

      summary:
        raw.summary ||
        '暂无详细说明。',

      keywords:
        normalizeArray(
          raw.keywords
        ),

      benefits:
        normalizeArray(
          raw.benefits
        ),

      suitable:
        normalizeArray(
          raw.suitable
        ),

      ingredients:
        normalizeIngredients(
          raw.ingredients
        ),

      steps:
        normalizeArray(
          raw.steps
        ),

      recommendations:
        normalizeRecommendations(
          raw.recommendations
        ),

      cautions:
        normalizeArray(
          raw.cautions
        ),

      medicalNotice:
        raw.medical_notice ||
        raw.medicalNotice ||
        '以上内容仅用于日常食养知识参考，不能替代医生诊断和治疗。'
    }
  },

  showError(message) {
    this.setData({
      status: 'error',
      errorMessage:
        message ||
        '查询失败，请稍后重试。'
    })
  },

  retrySearch() {
    this.requestLlmAnswer()
  },

  copySummary() {
    const result =
      this.data.result

    const content = [
      result.title,
      '',
      result.summary,
      '',
      result.benefits.length
        ? `主要功效：${result.benefits.join('、')}`
        : '',
      result.suitable.length
        ? `适宜参考：${result.suitable.join('、')}`
        : '',
      result.cautions.length
        ? `注意事项：${result.cautions.join('；')}`
        : '',
      '',
      result.medicalNotice
    ]
      .filter(Boolean)
      .join('\n')

    wx.setClipboardData({
      data: content,

      success() {
        wx.showToast({
          title: '内容已复制',
          icon: 'success'
        })
      }
    })
  }
})