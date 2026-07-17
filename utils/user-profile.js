const USER_PROFILE_KEY =
  'user_profile_v1'

const DEFAULT_USER_PROFILE = {
  constitution: '',
  gender: '',
  ageRange: '',
  pregnancyStatus: 'none',

  symptoms: [],
  foodPreferences: [],

  allergies: [],
  chronicDiseases: [],
  medications: [],
  foodAvoidances: [],

  completed: false,
  updatedAt: 0
}

function normalizeStringArray(value) {
  if (!Array.isArray(value)) {
    return []
  }

  return value
    .map((item) => {
      return String(
        item || ''
      ).trim()
    })
    .filter(Boolean)
}

function splitTextList(value) {
  return String(
    value || ''
  )
    .split(/[、,，;；\n]+/)
    .map((item) => {
      return item.trim()
    })
    .filter(Boolean)
}

function normalizeUserProfile(value) {
  const source =
    value &&
    typeof value === 'object'
      ? value
      : {}

  const profile = Object.assign(
    {},
    DEFAULT_USER_PROFILE,
    source
  )

  profile.constitution = String(
    profile.constitution || ''
  ).trim()

  profile.gender = String(
    profile.gender || ''
  ).trim()

  profile.ageRange = String(
    profile.ageRange || ''
  ).trim()

  profile.pregnancyStatus = String(
    profile.pregnancyStatus || 'none'
  ).trim()

  profile.symptoms =
    normalizeStringArray(
      profile.symptoms
    )

  profile.foodPreferences =
    normalizeStringArray(
      profile.foodPreferences
    )

  profile.allergies =
    normalizeStringArray(
      profile.allergies
    )

  profile.chronicDiseases =
    normalizeStringArray(
      profile.chronicDiseases
    )

  profile.medications =
    normalizeStringArray(
      profile.medications
    )

  profile.foodAvoidances =
    normalizeStringArray(
      profile.foodAvoidances
    )

  profile.completed = Boolean(
    profile.constitution
  )

  profile.updatedAt = Number(
    profile.updatedAt || 0
  )

  return profile
}

function getUserProfile() {
  try {
    const value =
      wx.getStorageSync(
        USER_PROFILE_KEY
      )

    return normalizeUserProfile(
      value
    )
  } catch (error) {
    console.error(
      '读取用户档案失败：',
      error
    )

    return normalizeUserProfile({})
  }
}

function saveUserProfile(value) {
  const profile =
    normalizeUserProfile(
      Object.assign(
        {},
        value,
        {
          updatedAt: Date.now()
        }
      )
    )

  wx.setStorageSync(
    USER_PROFILE_KEY,
    profile
  )

  return profile
}

function clearUserProfile() {
  wx.removeStorageSync(
    USER_PROFILE_KEY
  )
}

module.exports = {
  USER_PROFILE_KEY,
  DEFAULT_USER_PROFILE,
  getUserProfile,
  saveUserProfile,
  clearUserProfile,
  splitTextList,
  normalizeUserProfile
}