const STORAGE_KEY =
  'my_prescription_plans_v1'

function getPrescriptionPlans() {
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
      '读取我的方案失败：',
      error
    )

    return []
  }
}

function buildPlanName(
  items,
  normalizedText
) {
  const names =
    Array.isArray(items)
      ? items
          .map((item) => {
            return String(
              item.name || ''
            ).trim()
          })
          .filter(Boolean)
          .slice(0, 3)
      : []

  if (names.length) {
    return (
      names.join('·') +
      '方案'
    )
  }

  const firstLine = String(
    normalizedText || ''
  )
    .split(/\n+/)[0]
    .trim()

  return firstLine
    ? firstLine.slice(0, 16)
    : '未命名药方方案'
}

function createPlanId() {
  return (
    'plan_' +
    Date.now() +
    '_' +
    Math.random()
      .toString(36)
      .slice(2, 8)
  )
}

function savePrescriptionPlan(
  input
) {
  const source =
    input &&
    typeof input === 'object'
      ? input
      : {}

  const plans =
    getPrescriptionPlans()

  const normalizedText =
    String(
      source.normalizedText ||
      source.prescriptionText ||
      ''
    ).trim()

  if (!normalizedText) {
    throw new Error(
      '药方内容为空'
    )
  }

  const existingIndex =
    plans.findIndex((item) => {
      return (
        item.normalizedText ===
        normalizedText
      )
    })

  const now = Date.now()

  const existing =
    existingIndex >= 0
      ? plans[existingIndex]
      : null

  const plan = {
    id:
      existing
        ? existing.id
        : createPlanId(),

    name:
      existing
        ? existing.name
        : buildPlanName(
            source.items,
            normalizedText
          ),

    prescriptionText:
      String(
        source.prescriptionText ||
        normalizedText
      ).trim(),

    normalizedText,

    items:
      Array.isArray(source.items)
        ? source.items
        : [],

    auditResult:
      source.auditResult || {},

    score:
      Number(
        source.score || 0
      ),

    statusText:
      String(
        source.statusText ||
        ''
      ),

    profileSnapshot:
      source.profileSnapshot || {},

    createdAt:
      existing
        ? existing.createdAt
        : now,

    updatedAt: now
  }

  if (existingIndex >= 0) {
    plans.splice(
      existingIndex,
      1,
      plan
    )
  } else {
    plans.unshift(plan)
  }

  wx.setStorageSync(
    STORAGE_KEY,
    plans
  )

  return Object.assign(
    {},
    plan,
    {
      updated:
        existingIndex >= 0
    }
  )
}

function removePrescriptionPlan(
  planId
) {
  const plans =
    getPrescriptionPlans()
      .filter((item) => {
        return (
          item.id !== planId
        )
      })

  wx.setStorageSync(
    STORAGE_KEY,
    plans
  )

  return plans
}

module.exports = {
  STORAGE_KEY,
  getPrescriptionPlans,
  savePrescriptionPlan,
  removePrescriptionPlan
}
