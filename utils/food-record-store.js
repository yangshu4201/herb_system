const RECORD_STORAGE_KEY = 'food_care_records'
const MAX_RECORD_COUNT = 200

function padNumber(number) {
  return number < 10 ? '0' + number : String(number)
}

function formatDate(date) {
  return [
    date.getFullYear(),
    padNumber(date.getMonth() + 1),
    padNumber(date.getDate())
  ].join('-')
}

function formatDateTime(date) {
  return formatDate(date) + ' ' + [
    padNumber(date.getHours()),
    padNumber(date.getMinutes())
  ].join(':')
}

function createId(prefix) {
  return prefix + '_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8)
}

function safeString(value) {
  if (value === undefined || value === null) {
    return ''
  }

  if (Array.isArray(value)) {
    return value.join('、')
  }

  if (typeof value === 'object') {
    try {
      return JSON.stringify(value)
    } catch (error) {
      return ''
    }
  }

  return String(value)
}

function readFoodRecords() {
  const records = wx.getStorageSync(RECORD_STORAGE_KEY)

  if (!Array.isArray(records)) {
    return []
  }

  return records.sort(function(a, b) {
    return Number(b.timestamp || 0) - Number(a.timestamp || 0)
  })
}

function writeFoodRecords(records) {
  const safeRecords = Array.isArray(records) ? records : []

  wx.setStorageSync(
    RECORD_STORAGE_KEY,
    safeRecords.slice(0, MAX_RECORD_COUNT)
  )
}

function buildFingerprint(record) {
  return [
    record.source || '',
    record.title || '',
    record.content || '',
    record.ingredients || '',
    record.method || '',
    record.effect || ''
  ].join('|').slice(0, 500)
}

function saveFoodRecord(record, options) {
  const opts = options || {}
  const now = new Date()
  const records = readFoodRecords()

  const newRecord = Object.assign({
    id: createId(record.source === 'recommend' ? 'rec' : 'manual'),
    source: 'manual',
    sourceText: '手动记录',
    title: '',
    content: '',
    ingredients: '',
    method: '',
    effect: '',
    contraindication: '',
    mealTime: '',
    feeling: '',
    note: '',
    tags: [],
    context: {},
    date: formatDate(now),
    createdAt: formatDateTime(now),
    timestamp: now.getTime()
  }, record || {})

  newRecord.fingerprint = buildFingerprint(newRecord)

  if (opts.dedupe) {
    const duplicate = records.find(function(item) {
      const isSame = item.fingerprint === newRecord.fingerprint
      const timeDiff = Math.abs(Number(item.timestamp || 0) - Number(newRecord.timestamp || 0))

      return isSame && timeDiff < 5 * 60 * 1000
    })

    if (duplicate) {
      return {
        saved: false,
        duplicated: true,
        record: duplicate
      }
    }
  }

  records.unshift(newRecord)
  writeFoodRecords(records)

  return {
    saved: true,
    duplicated: false,
    record: newRecord
  }
}

function pickFirst(source, keys, fallback) {
  const data = source || {}

  for (let i = 0; i < keys.length; i += 1) {
    const key = keys[i]

    if (data[key] !== undefined && data[key] !== null && data[key] !== '') {
      return data[key]
    }
  }

  return fallback || ''
}

function saveRecommendationRecord(payload) {
  const data = payload || {}
  const result = data.result || data.recommendation || data.recipe || data
  const context = data.context || {}
  const now = new Date()

  const title = safeString(
    pickFirst(
      result,
      [
        'title',
        'name',
        'recipeName',
        'dishName',
        'foodName',
        'mealName'
      ],
      '药膳推荐'
    )
  )

  const content = safeString(
    pickFirst(
      result,
      [
        'content',
        'desc',
        'description',
        'reason',
        'recommendReason',
        'suggestion',
        'summary'
      ],
      ''
    )
  )

  const ingredients = safeString(
    pickFirst(
      result,
      [
        'ingredients',
        'materials',
        'ingredientList',
        'materialList',
        'foods'
      ],
      ''
    )
  )

  const method = safeString(
    pickFirst(
      result,
      [
        'method',
        'steps',
        'practice',
        'cookingMethod',
        'makeMethod'
      ],
      ''
    )
  )

  const effect = safeString(
    pickFirst(
      result,
      [
        'effect',
        'effects',
        'benefit',
        'benefits',
        'function',
        'functions'
      ],
      ''
    )
  )

  const contraindication = safeString(
    pickFirst(
      result,
      [
        'taboo',
        'contraindication',
        'contraindications',
        'notice',
        'attention',
        'warning'
      ],
      ''
    )
  )

  const tags = result.tags && Array.isArray(result.tags)
    ? result.tags
    : []

  const record = {
    id: createId('rec'),
    source: 'recommend',
    sourceText: '药膳推荐生成',
    title: title,
    content: content,
    ingredients: ingredients,
    method: method,
    effect: effect,
    contraindication: contraindication,
    mealTime: '未填写',
    feeling: '',
    note: '',
    tags: tags,
    context: context,
    date: formatDate(now),
    createdAt: formatDateTime(now),
    timestamp: now.getTime()
  }

  return saveFoodRecord(record, {
    dedupe: true
  })
}

function saveRecommendationRecords(payload) {
  const data = payload || {}
  const list = data.list || data.results || data.recommendations || data.recipes
  const context = data.context || {}

  if (!Array.isArray(list)) {
    return [saveRecommendationRecord(data)]
  }

  return list.map(function(item) {
    return saveRecommendationRecord({
      result: item,
      context: context
    })
  })
}

function saveManualFoodRecord(form) {
  const now = new Date()
  const data = form || {}

  const title = safeString(data.title).trim()
  const note = safeString(data.note).trim()
  const feeling = safeString(data.feeling).trim()

  if (!title) {
    return {
      saved: false,
      error: '请输入食养名称'
    }
  }

  const record = {
    id: createId('manual'),
    source: 'manual',
    sourceText: '手动记录',
    title: title,
    content: note,
    ingredients: '',
    method: '',
    effect: '',
    contraindication: '',
    mealTime: data.mealTime || '其他',
    feeling: feeling,
    note: note,
    tags: [],
    context: {},
    date: formatDate(now),
    createdAt: formatDateTime(now),
    timestamp: now.getTime()
  }

  return saveFoodRecord(record, {
    dedupe: false
  })
}

function deleteFoodRecord(id) {
  const records = readFoodRecords().filter(function(item) {
    return item.id !== id
  })

  writeFoodRecords(records)

  return records
}

function clearFoodRecords() {
  wx.removeStorageSync(RECORD_STORAGE_KEY)
}

module.exports = {
  RECORD_STORAGE_KEY: RECORD_STORAGE_KEY,
  readFoodRecords: readFoodRecords,
  writeFoodRecords: writeFoodRecords,
  saveFoodRecord: saveFoodRecord,
  saveRecommendationRecord: saveRecommendationRecord,
  saveRecommendationRecords: saveRecommendationRecords,
  saveManualFoodRecord: saveManualFoodRecord,
  deleteFoodRecord: deleteFoodRecord,
  clearFoodRecords: clearFoodRecords,
  formatDate: formatDate,
  formatDateTime: formatDateTime
}
