const STORAGE_KEY =
  'food_care_records_v1'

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

function formatDateKey(date) {
  return [
    date.getFullYear(),
    padNumber(date.getMonth() + 1),
    padNumber(date.getDate())
  ].join('-')
}

function createRecordId() {
  return (
    'food_record_' +
    Date.now() +
    '_' +
    Math.random()
      .toString(36)
      .slice(2, 8)
  )
}

function getFoodCareRecords() {
  try {
    const value =
      wx.getStorageSync(
        STORAGE_KEY
      )

    return Array.isArray(value)
      ? value
      : []
  } catch (error) {
    console.error(
      '读取食养记录失败：',
      error
    )

    return []
  }
}

function saveFoodCareRecord(input) {
  const source =
    input &&
    typeof input === 'object'
      ? input
      : {}

  const recipe =
    source.recipe &&
    typeof source.recipe === 'object'
      ? source.recipe
      : {}

  const title =
    safeText(
      recipe.title
    )

  if (!title) {
    throw new Error(
      '药膳名称为空'
    )
  }

  const now =
    Date.now()

  const eatenAt =
    Number(
      source.eatenAt ||
      now
    )

  const record = {
    id:
      safeText(
        source.id
      ) ||
      createRecordId(),

    recipe:
      Object.assign(
        {},
        recipe
      ),

    context:
      source.context &&
      typeof source.context === 'object'
        ? source.context
        : {},

    mealScene:
      safeText(
        source.mealScene
      ) ||
      '午餐',

    portion:
      safeText(
        source.portion
      ) ||
      '适量',

    feeling:
      safeText(
        source.feeling
      ) ||
      '舒服',

    note:
      safeText(
        source.note
      ),

    eatenAt,

    dateKey:
      safeText(
        source.dateKey
      ) ||
      formatDateKey(
        new Date(eatenAt)
      ),

    createdAt:
      Number(
        source.createdAt ||
        now
      ),

    updatedAt:
      now
  }

  const records =
    getFoodCareRecords()

  const existingIndex =
    records.findIndex(
      (item) => {
        return (
          item.id ===
          record.id
        )
      }
    )

  if (existingIndex >= 0) {
    records.splice(
      existingIndex,
      1,
      record
    )
  } else {
    records.unshift(
      record
    )
  }

  records.sort(
    (left, right) => {
      return Number(
        right.eatenAt || 0
      ) -
      Number(
        left.eatenAt || 0
      )
    }
  )

  wx.setStorageSync(
    STORAGE_KEY,
    records
  )

  return record
}

function removeFoodCareRecord(recordId) {
  const id =
    safeText(recordId)

  const records =
    getFoodCareRecords()
      .filter(
        (item) => {
          return (
            item.id !== id
          )
        }
      )

  wx.setStorageSync(
    STORAGE_KEY,
    records
  )

  return records
}

function getFoodCareStats(records) {
  const list =
    safeArray(records)

  const monthKey =
    formatDateKey(
      new Date()
    ).slice(0, 7)

  const monthCount =
    list.filter(
      (item) => {
        return safeText(
          item.dateKey
        ).slice(0, 7) === monthKey
      }
    ).length

  const dateMap = {}

  list.forEach(
    (item) => {
      const dateKey =
        safeText(
          item.dateKey
        )

      if (dateKey) {
        dateMap[dateKey] = true
      }
    }
  )

  let streak = 0
  const cursor =
    new Date()

  while (
    dateMap[
      formatDateKey(cursor)
    ]
  ) {
    streak += 1
    cursor.setDate(
      cursor.getDate() - 1
    )
  }

  return {
    monthCount,
    streak
  }
}

module.exports = {
  STORAGE_KEY,
  formatDateKey,
  getFoodCareRecords,
  saveFoodCareRecord,
  removeFoodCareRecord,
  getFoodCareStats
}
