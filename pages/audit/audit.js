const API_BASE_URL = 'http://39.106.162.23'

const {
  getUserProfile
} = require('../../utils/user-profile.js')

const {
  savePrescriptionPlan
} = require('../../utils/my-prescription-plans.js')

const SEVERITY_META = {
  critical: {
    text: '严重风险',
    className: 'severity-critical',
    penalty: 40
  },
  high: {
    text: '高风险',
    className: 'severity-high',
    penalty: 28
  },
  medium: {
    text: '中风险',
    className: 'severity-medium',
    penalty: 14
  },
  low: {
    text: '低风险',
    className: 'severity-low',
    penalty: 6
  },
  unknown: {
    text: '待复核',
    className: 'severity-unknown',
    penalty: 8
  }
}

const AUDIT_THEME_LIBRARY = [
  {
    key: 'qi-tonic',
    label: '补气健脾',
    glyph: '气',
    keywords: [
      '黄芪', '党参', '人参', '太子参',
      '白术', '山药', '茯苓', '甘草', '大枣'
    ],
    graphNodes: ['脾', '气', '和'],
    briefLines: [
      '补气健脾方向较明确',
      '配伍整体偏温和',
      '宜结合气虚表现参考'
    ],
    riskHint: '实热或明显上火者不宜过量进补',
    advice: [
      {
        icon: '晨',
        title: '晨间温食',
        desc: '更利于脾胃运化'
      },
      {
        icon: '量',
        title: '适量进补',
        desc: '避免连续过量'
      },
      {
        icon: '察',
        title: '观察体感',
        desc: '留意口干与腹胀'
      }
    ]
  },
  {
    key: 'damp-relief',
    label: '清热祛湿',
    glyph: '湿',
    keywords: [
      '薏米', '薏苡仁', '冬瓜', '荷叶',
      '赤小豆', '白扁豆', '泽泻',
      '车前子', '茯苓', '陈皮'
    ],
    graphNodes: ['清', '利', '轻'],
    briefLines: [
      '清润祛湿方向较明显',
      '适合湿热季节作参考',
      '脾胃虚寒者需谨慎'
    ],
    riskHint: '体质偏寒或大便稀溏者注意频次',
    advice: [
      {
        icon: '淡',
        title: '清淡饮食',
        desc: '少食肥甘厚味'
      },
      {
        icon: '温',
        title: '避免过凉',
        desc: '虚寒者宜温食'
      },
      {
        icon: '察',
        title: '观察反应',
        desc: '留意胃肠不适'
      }
    ]
  },
  {
    key: 'yin-nourish',
    label: '养阴润燥',
    glyph: '润',
    keywords: [
      '百合', '银耳', '玉竹', '麦冬',
      '沙参', '石斛', '枸杞',
      '女贞子', '桑葚', '梨'
    ],
    graphNodes: ['阴', '肺', '润'],
    briefLines: [
      '养阴润燥方向较清晰',
      '配伍整体柔润平和',
      '宜结合口干燥感参考'
    ],
    riskHint: '痰湿偏重或腹泻人群不宜过量',
    advice: [
      {
        icon: '润',
        title: '温润烹调',
        desc: '煮汤煮粥更佳'
      },
      {
        icon: '少',
        title: '少辛少燥',
        desc: '减少辛辣煎炸'
      },
      {
        icon: '息',
        title: '规律休息',
        desc: '配合养阴作息'
      }
    ]
  },
  {
    key: 'warming',
    label: '温补调养',
    glyph: '温',
    keywords: [
      '生姜', '干姜', '肉桂', '桂圆',
      '龙眼肉', '当归', '红枣',
      '羊肉', '杜仲', '巴戟天'
    ],
    graphNodes: ['温', '阳', '暖'],
    briefLines: [
      '温补方向较为明显',
      '适合虚寒状态作参考',
      '阴虚火旺者需谨慎'
    ],
    riskHint: '口干、咽燥或上火明显时应谨慎',
    advice: [
      {
        icon: '量',
        title: '适量温补',
        desc: '不宜连续过量'
      },
      {
        icon: '暖',
        title: '温热食用',
        desc: '避免同时生冷'
      },
      {
        icon: '察',
        title: '观察上火',
        desc: '留意口干咽燥'
      }
    ]
  },
  {
    key: 'calming',
    label: '养心安神',
    glyph: '安',
    keywords: [
      '莲子', '酸枣仁', '柏子仁', '远志',
      '夜交藤', '合欢皮', '龙眼肉',
      '百合', '茯神', '浮小麦'
    ],
    graphNodes: ['心', '神', '宁'],
    briefLines: [
      '养心安神方向较明确',
      '宜配合规律作息参考',
      '白天嗜睡者注意用量'
    ],
    riskHint: '服用镇静类药物者应先咨询专业人员',
    advice: [
      {
        icon: '夜',
        title: '晚间食养',
        desc: '睡前两小时为宜'
      },
      {
        icon: '静',
        title: '减少刺激',
        desc: '少咖啡与浓茶'
      },
      {
        icon: '息',
        title: '固定作息',
        desc: '连续观察睡眠'
      }
    ]
  },
  {
    key: 'digestive',
    label: '理气和胃',
    glyph: '和',
    keywords: [
      '陈皮', '砂仁', '佛手', '枳壳',
      '山楂', '麦芽', '神曲',
      '莱菔子', '厚朴', '半夏'
    ],
    graphNodes: ['脾', '胃', '和'],
    briefLines: [
      '理气和胃方向较突出',
      '宜结合腹胀食少参考',
      '胃酸明显者注意刺激'
    ],
    riskHint: '胃黏膜敏感或反酸明显者注意频次',
    advice: [
      {
        icon: '少',
        title: '少量多餐',
        desc: '避免一次过饱'
      },
      {
        icon: '温',
        title: '温热入口',
        desc: '少食生冷油腻'
      },
      {
        icon: '缓',
        title: '细嚼慢咽',
        desc: '减轻脾胃负担'
      }
    ]
  },
  {
    key: 'blood-flow',
    label: '活血调养',
    glyph: '活',
    keywords: [
      '丹参', '川芎', '桃仁', '红花',
      '当归', '赤芍', '益母草',
      '鸡血藤', '三七', '玫瑰花'
    ],
    graphNodes: ['血', '通', '和'],
    briefLines: [
      '活血通络方向较明显',
      '经期与出血风险需关注',
      '服用抗凝药者应谨慎'
    ],
    riskHint: '孕期、经量过多或服用抗凝药者需专业复核',
    advice: [
      {
        icon: '慎',
        title: '特殊人群',
        desc: '孕期经期需谨慎'
      },
      {
        icon: '药',
        title: '核对用药',
        desc: '关注抗凝药物'
      },
      {
        icon: '察',
        title: '观察出血',
        desc: '异常及时就医'
      }
    ]
  },
  {
    key: 'balanced',
    label: '平和调养',
    glyph: '和',
    keywords: [],
    graphNodes: ['安', '和', '宜'],
    briefLines: [
      '配伍整体较为平和',
      '当前未见明显冲突',
      '宜结合个人体质参考'
    ],
    riskHint: '首次使用仍建议从少量开始并观察反应',
    advice: [
      {
        icon: '温',
        title: '温和饮食',
        desc: '避免一次过量'
      },
      {
        icon: '察',
        title: '观察反应',
        desc: '连续观察三至五天'
      },
      {
        icon: '息',
        title: '规律作息',
        desc: '配合清淡饮食'
      }
    ]
  }
]

function requestJson(url, data, timeout) {
  return new Promise((resolve, reject) => {
    wx.request({
      url,
      method: 'POST',
      timeout: timeout || 90000,
      header: {
        'content-type': 'application/json'
      },
      data,
      success(response) {
        const payload = response.data || {}

        if (
          response.statusCode === 200 &&
          Number(payload.code) === 0
        ) {
          resolve(payload.data || {})
          return
        }

        reject(
          new Error(
            payload.message ||
            `请求失败：${response.statusCode}`
          )
        )
      },
      fail(error) {
        reject(error)
      }
    })
  })
}

function normalizeItems(value) {
  if (!Array.isArray(value)) {
    return []
  }

  return value
    .map((item) => {
      if (!item || typeof item !== 'object') {
        return null
      }

      const name = String(
        item.name ||
        item.herbName ||
        item.herb ||
        ''
      ).trim()

      const amount = String(
        item.amount ||
        item.dosage ||
        item.dose ||
        item.quantity ||
        ''
      ).trim()

      const unit = String(
        item.unit || ''
      ).trim()

      if (!name) {
        return null
      }

      return {
        name,
        amount,
        unit,
        displayDose:
          [amount, unit]
            .filter(Boolean)
            .join('') ||
          '剂量未标注'
      }
    })
    .filter(Boolean)
}

function normalizeFindings(value) {
  if (!Array.isArray(value)) {
    return []
  }

  return value.map((item, index) => {
    const source =
      item && typeof item === 'object'
        ? item
        : {}

    const severity = String(
      source.severity || 'unknown'
    ).toLowerCase()

    const meta =
      SEVERITY_META[severity] ||
      SEVERITY_META.unknown

    const herbs =
      Array.isArray(source.herbs)
        ? source.herbs
            .map((name) => {
              return String(name || '').trim()
            })
            .filter(Boolean)
        : []

    return {
      id:
        source.id ||
        `finding_${index}`,
      type:
        String(
          source.type ||
          'GENERAL'
        ),
      severity,
      severityText: meta.text,
      severityClass:
        meta.className,
      conclusion:
        String(
          source.conclusion ||
          '需要进一步核对'
        ).trim(),
      rationale:
        String(
          source.rationale || ''
        ).trim(),
      herbs,
      herbsText:
        herbs.length
          ? herbs.join('、')
          : '综合提示',
      confidence:
        Number(
          source.confidence || 0
        ),
      evidenceIds:
        Array.isArray(
          source.evidenceIds
        )
          ? source.evidenceIds
          : []
    }
  })
}

function detectAuditTheme(items, text) {
  const names =
    Array.isArray(items)
      ? items.map((item) => {
          return String(
            item.name || ''
          )
        })
      : []

  const searchableText = [
    names.join(' '),
    String(text || '')
  ].join(' ')

  let bestTheme =
    AUDIT_THEME_LIBRARY[
      AUDIT_THEME_LIBRARY.length - 1
    ]

  let bestScore = 0

  AUDIT_THEME_LIBRARY.forEach((theme) => {
    if (theme.key === 'balanced') {
      return
    }

    let score = 0

    theme.keywords.forEach((keyword) => {
      if (
        searchableText.indexOf(
          keyword
        ) !== -1
      ) {
        score += 1
      }
    })

    if (score > bestScore) {
      bestScore = score
      bestTheme = theme
    }
  })

  return Object.assign({}, bestTheme)
}

function buildResultView(rawResult, theme) {
  const raw =
    rawResult &&
    typeof rawResult === 'object'
      ? rawResult
      : {}

  const findings =
    normalizeFindings(
      raw.findings
    )

  let score = 100

  findings.forEach((finding) => {
    const meta =
      SEVERITY_META[
        finding.severity
      ] ||
      SEVERITY_META.unknown

    score -= meta.penalty
  })

  score = Math.max(
    0,
    Math.min(
      100,
      Math.round(score)
    )
  )

  const hasHighRisk =
    findings.some((item) => {
      return (
        item.severity === 'critical' ||
        item.severity === 'high'
      )
    })

  const hasMediumRisk =
    findings.some((item) => {
      return item.severity === 'medium'
    })

  let statusText = '整体平稳'
  let statusDesc = '未见明确高风险'
  let statusClass = 'status-good'

  if (hasHighRisk) {
    statusText = '建议复核'
    statusDesc = '存在较高风险提示'
    statusClass = 'status-danger'
  } else if (
    hasMediumRisk ||
    findings.length
  ) {
    statusText = '谨慎参考'
    statusDesc = '存在需关注项目'
    statusClass = 'status-warning'
  }

  const confidence =
    Number(
      raw.overallConfidence || 0
    )

  const themeBriefLines =
    theme &&
    Array.isArray(
      theme.briefLines
    )
      ? theme.briefLines
      : []

  const briefLines = [
    themeBriefLines[0] ||
      '配伍整体较为平和',
    findings.length
      ? `当前风险提示 ${findings.length} 项`
      : (
          themeBriefLines[1] ||
          '当前未见明显冲突'
        ),
    themeBriefLines[2] ||
      '宜结合个人体质参考'
  ]

  return {
    score,
    progressStyle:
      `background: conic-gradient(#2f6f52 0 ${score}%, #e4e9df ${score}% 100%);`,
    statusText,
    statusDesc,
    statusClass,
    confidenceText:
      confidence > 0
        ? `${Math.round(
            confidence * 100
          )}%`
        : '未标注',
    findings,
    compactFindings:
      findings.slice(0, 2),
    findingCount:
      findings.length,
    briefLines
  }
}

function buildProfileDisplay(profile) {
  const source = profile || {}

  const symptoms =
    Array.isArray(
      source.symptoms
    )
      ? source.symptoms
      : []

  const preferences =
    Array.isArray(
      source.foodPreferences
    )
      ? source.foodPreferences
      : []

  return {
    constitution:
      source.constitution ||
      '未完善',
    symptoms:
      symptoms.length
        ? symptoms
            .slice(0, 3)
            .join('、')
        : '未填写',
    preferences:
      preferences.length
        ? preferences
            .slice(0, 3)
            .join('、')
        : '未填写'
  }
}

function buildAnalysisData(
  items,
  theme,
  profile
) {
  const herbNames =
    Array.isArray(items)
      ? items
          .map((item) => {
            return item.name
          })
          .filter(Boolean)
          .slice(0, 6)
      : []

  return {
    rows: [
      {
        key: 'direction',
        icon: '向',
        label: '调养方向',
        value: theme.label
      },
      {
        key: 'herbs',
        icon: '药',
        label: '核心药材',
        value:
          herbNames.length
            ? herbNames
                .slice(0, 3)
                .join('、')
            : '暂未识别'
      },
      {
        key: 'profile',
        icon: '体',
        label: '体质参考',
        value:
          profile.constitution ||
          '未完善'
      }
    ],
    herbNames
  }
}

Page({
  data: {
    mode: 'manual',
    prescriptionText: '',
    imagePath: '',
    textCount: 0,

    profile: {
      constitution: '',
      symptoms: [],
      foodPreferences: [],
      allergies: [],
      chronicDiseases: [],
      medications: [],
      foodAvoidances: []
    },

    profileDisplay: {
      constitution: '未完善',
      symptoms: '未填写',
      preferences: '未填写'
    },

    profileCompleted: false,
    profileTags: [],

    ocrLoading: false,
    auditLoading: false,

    hasResult: false,
    saved: false,

    normalizedText: '',
    parsedItems: [],
    rawAuditResult: null,

    auditTheme:
      AUDIT_THEME_LIBRARY[
        AUDIT_THEME_LIBRARY.length - 1
      ],

    analysisData: {
      rows: [],
      herbNames: []
    },

    resultView: {
      score: 0,
      progressStyle: '',
      statusText: '待审查',
      statusDesc:
        '录入药方后开始审查',
      statusClass:
        'status-waiting',
      confidenceText:
        '未标注',
      findings: [],
      compactFindings: [],
      findingCount: 0,
      briefLines: []
    }
  },

  onLoad() {
    this.loadProfile()
  },

  onShow() {
    this.loadProfile()
  },

  loadProfile() {
    const profile =
      getUserProfile()

    const tags = []

    if (profile.constitution) {
      tags.push(
        profile.constitution
      )
    }

    ;(
      profile.symptoms || []
    )
      .slice(0, 2)
      .forEach((item) => {
        tags.push(item)
      })

    ;(
      profile.foodPreferences || []
    )
      .slice(0, 1)
      .forEach((item) => {
        tags.push(item)
      })

    this.setData({
      profile,
      profileDisplay:
        buildProfileDisplay(
          profile
        ),
      profileCompleted:
        Boolean(
          profile.completed
        ),
      profileTags: tags
    })
  },

  goProfile() {
    wx.navigateTo({
      url:
        '/pages/profile/profile'
    })
  },

  switchMode(event) {
    const mode =
      event.currentTarget
        .dataset.mode

    if (
      !mode ||
      this.data.ocrLoading
    ) {
      return
    }

    // 三种方式始终并列存在：
    // manual：直接在文本框中录入并审查；
    // camera：拍照后 OCR，识别文字仍可手动修改；
    // album：从相册 OCR，识别文字仍可手动修改。
    this.setData({
      mode
    })

    if (mode === 'camera') {
      this.choosePrescriptionImage(
        ['camera']
      )

      return
    }

    if (mode === 'album') {
      this.choosePrescriptionImage(
        ['album']
      )
    }
  },

  onPrescriptionInput(event) {
    const value =
      event.detail.value || ''

    this.setData({
      prescriptionText: value,
      textCount: value.length,
      saved: false
    })
  },

  choosePrescriptionImage(sourceType) {
    if (this.data.ocrLoading) {
      return
    }

    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType,

      success: (result) => {
        const file =
          result.tempFiles &&
          result.tempFiles[0]

        if (
          !file ||
          !file.tempFilePath
        ) {
          return
        }

        this.setData({
          imagePath:
            file.tempFilePath,
          hasResult: false,
          saved: false
        })

        this.uploadImageForOcr(
          file.tempFilePath
        )
      },

      fail: (error) => {
        if (
          error &&
          String(
            error.errMsg || ''
          ).indexOf('cancel') !== -1
        ) {
          return
        }

        console.error(
          '选择药方图片失败：',
          error
        )

        wx.showToast({
          title:
            '选择图片失败',
          icon: 'none'
        })
      }
    })
  },

  reselectImage() {
    const sourceType =
      this.data.mode === 'camera'
        ? ['camera']
        : ['album']

    this.choosePrescriptionImage(
      sourceType
    )
  },

  previewImage() {
    if (!this.data.imagePath) {
      return
    }

    wx.previewImage({
      current:
        this.data.imagePath,
      urls: [
        this.data.imagePath
      ]
    })
  },

  uploadImageForOcr(filePath) {
    this.setData({
      ocrLoading: true,

      ocrStatusText:
        '正在识别药方图片…'
    })

    wx.uploadFile({
      url:
        `${API_BASE_URL}/api/prescription/ocr`,
      filePath,
      name: 'file',
      timeout: 90000,

      success: (response) => {
        let payload = {}

        try {
          payload =
            JSON.parse(
              response.data || '{}'
            )
        } catch (error) {
          console.error(
            'OCR响应解析失败：',
            error
          )
        }

        if (
          response.statusCode !== 200 ||
          Number(payload.code) !== 0
        ) {
          wx.showToast({
            title:
              payload.message ||
              '药方识别失败',
            icon: 'none'
          })

          return
        }

        const data =
          payload.data || {}

        const recognizedText =
          String(
            data.normalizedText ||
            data.rawText ||
            data.text ||
            ''
          ).trim()

        const items =
          normalizeItems(
            data.items
          )

        this.setData({
          prescriptionText:
            recognizedText,

          textCount:
            recognizedText.length,

          normalizedText:
            recognizedText,

          parsedItems:
            items,

          ocrStatusText:
            '识别完成，可在下方继续修改'
        })
      },

      fail: (error) => {
        console.error(
          'OCR请求失败：',
          error
        )

        this.setData({
          ocrStatusText:
            '识别失败，请重新拍照或上传'
        })

        wx.showToast({
          title:
            '识别服务连接失败',
          icon: 'none'
        })
      },

      complete: () => {
        this.setData({
          ocrLoading: false
        })
      }
    })
  },

  startAudit() {
    if (this.data.auditLoading) {
      return
    }

    const text = String(
      this.data.prescriptionText ||
      ''
    ).trim()

    if (!text) {
      wx.showToast({
        title:
          '请先录入药方内容',
        icon: 'none'
      })

      return
    }

    if (
      !this.data.profileCompleted
    ) {
      wx.showModal({
        title:
          '体质档案未完善',
        content:
          '完善体质档案后，审查结果会结合个人体质、症状和忌口进行分析。',
        confirmText:
          '去完善',
        cancelText:
          '继续审查',

        success: (result) => {
          if (result.confirm) {
            this.goProfile()
          } else {
            this.executeAudit(text)
          }
        }
      })

      return
    }

    this.executeAudit(text)
  },

  executeAudit(text) {
    this.setData({
      auditLoading: true,

      saved: false
    })

    requestJson(
      `${API_BASE_URL}/api/prescription/text`,
      {
        text
      },
      30000
    )
      .catch((error) => {
        console.warn(
          '格式化接口失败，直接使用原文继续审查：',
          error
        )

        return {
          normalizedText: text,
          items: []
        }
      })
      .then((parsedData) => {
        const normalizedText =
          String(
            parsedData.normalizedText ||
            parsedData.text ||
            text
          ).trim()

        const parsedItems =
          normalizeItems(
            parsedData.items
          )

        return requestJson(
          `${API_BASE_URL}/api/prescription/audit`,
          {
            normalizedText,
            userProfile:
              this.data.profile || {}
          },
          120000
        ).then((auditResult) => {
          return {
            normalizedText,
            parsedItems,
            auditResult
          }
        })
      })
      .then((bundle) => {
        const fullAuditResult =
          bundle.auditResult || {}

        const coreAuditResult =
          fullAuditResult.agentResult ||
          fullAuditResult.auditResult ||
          fullAuditResult.result ||
          fullAuditResult

        const auditItems =
          normalizeItems(
            fullAuditResult.items ||
            (
              fullAuditResult
                .parsedPrescription &&
              fullAuditResult
                .parsedPrescription
                .items
            ) ||
            coreAuditResult.items
          )

        const parsedItems =
          bundle.parsedItems.length
            ? bundle.parsedItems
            : auditItems

        const auditTheme =
          detectAuditTheme(
            parsedItems,
            bundle.normalizedText
          )

        const resultView =
          buildResultView(
            coreAuditResult,
            auditTheme
          )

        const analysisData =
          buildAnalysisData(
            parsedItems,
            auditTheme,
            this.data.profile
          )

        this.setData({
          normalizedText:
            bundle.normalizedText,
          parsedItems,
          rawAuditResult:
            fullAuditResult,
          auditTheme,
          resultView,
          analysisData,
          hasResult: true
        })
})
      .catch((error) => {
        console.error(
          '药方审查失败：',
          error
        )

        wx.showModal({
          title:
            '审查失败',
          content:
            error.message ||
            '服务器暂时无法完成审查，请稍后重试。',
          showCancel: false
        })
      })
      .then(() => {
        this.setData({
          auditLoading: false
        })
      })
  },

  resetAudit() {
    this.setData({
      prescriptionText: '',
      imagePath: '',
      textCount: 0,
      hasResult: false,
      saved: false,
      normalizedText: '',
      parsedItems: [],
      rawAuditResult: null,
      auditTheme:
        AUDIT_THEME_LIBRARY[
          AUDIT_THEME_LIBRARY.length - 1
        ],
      analysisData: {
        rows: [],
        herbNames: []
      },
      mode: 'manual'
    })

    wx.pageScrollTo({
      scrollTop: 0,
      duration: 300
    })
  },

  saveToMyPlans() {
    if (!this.data.hasResult) {
      wx.showToast({
        title:
          '请先完成药方审查',
        icon: 'none'
      })

      return
    }

    try {
      const savedPlan =
        savePrescriptionPlan({
          prescriptionText:
            this.data.prescriptionText,
          normalizedText:
            this.data.normalizedText,
          items:
            this.data.parsedItems,
          auditResult:
            this.data.rawAuditResult,
          score:
            this.data.resultView.score,
          statusText:
            this.data.resultView.statusText,
          profileSnapshot:
            this.data.profile,
          theme:
            this.data.auditTheme
        })

      this.setData({
        saved: true
      })

      wx.showToast({
        title:
          savedPlan.updated
            ? '方案已更新'
            : '已保存到我的方案',
        icon: 'success'
      })
    } catch (error) {
      console.error(
        '保存方案失败：',
        error
      )

      wx.showToast({
        title:
          '保存失败，请重试',
        icon: 'none'
      })
    }
  }
})
