const {
  getUserProfile,
  saveUserProfile,
  splitTextList
} = require(
  '../../utils/user-profile.js'
)

Page({
  data: {
    formData: {
      constitution: '',
      gender: '',
      ageRange: '',
      pregnancyStatus: 'none',

      symptoms: [],
      foodPreferences: []
    },

    allergiesText: '',
    chronicDiseasesText: '',
    medicationsText: '',
    foodAvoidancesText: '',

    constitutionOptions: [
      {
        label: '平和质',
        selected: false
      },
      {
        label: '气虚质',
        selected: false
      },
      {
        label: '阳虚质',
        selected: false
      },
      {
        label: '阴虚质',
        selected: false
      },
      {
        label: '痰湿质',
        selected: false
      },
      {
        label: '湿热质',
        selected: false
      },
      {
        label: '血瘀质',
        selected: false
      },
      {
        label: '气郁质',
        selected: false
      },
      {
        label: '特禀质',
        selected: false
      }
    ],

    genderOptions: [
      {
        label: '男',
        value: 'male',
        selected: false
      },
      {
        label: '女',
        value: 'female',
        selected: false
      },
      {
        label: '暂不填写',
        value: 'unknown',
        selected: false
      }
    ],

    ageRangeOptions: [
      {
        label: '18岁以下',
        value: 'under18',
        selected: false
      },
      {
        label: '18—29岁',
        value: '18-29',
        selected: false
      },
      {
        label: '30—44岁',
        value: '30-44',
        selected: false
      },
      {
        label: '45—59岁',
        value: '45-59',
        selected: false
      },
      {
        label: '60岁以上',
        value: '60plus',
        selected: false
      }
    ],

    pregnancyOptions: [
      {
        label: '非孕期',
        value: 'none',
        selected: true
      },
      {
        label: '备孕期',
        value: 'planning',
        selected: false
      },
      {
        label: '孕期',
        value: 'pregnant',
        selected: false
      },
      {
        label: '哺乳期',
        value: 'breastfeeding',
        selected: false
      }
    ],

    symptomOptions: [
      {
        label: '容易疲劳',
        selected: false
      },
      {
        label: '手脚冰凉',
        selected: false
      },
      {
        label: '容易上火',
        selected: false
      },
      {
        label: '睡眠不佳',
        selected: false
      },
      {
        label: '食欲不振',
        selected: false
      },
      {
        label: '口干口渴',
        selected: false
      },
      {
        label: '腹胀便溏',
        selected: false
      },
      {
        label: '情绪低落',
        selected: false
      },
      {
        label: '容易出汗',
        selected: false
      },
      {
        label: '皮肤干燥',
        selected: false
      }
    ],

    preferenceOptions: [
      {
        label: '清淡',
        selected: false
      },
      {
        label: '少油',
        selected: false
      },
      {
        label: '少盐',
        selected: false
      },
      {
        label: '温补',
        selected: false
      },
      {
        label: '清润',
        selected: false
      },
      {
        label: '祛湿',
        selected: false
      },
      {
        label: '易消化',
        selected: false
      },
      {
        label: '素食为主',
        selected: false
      }
    ],

    saving: false
  },

  onLoad() {
    this.loadSavedProfile()
  },

  loadSavedProfile() {
    const profile =
      getUserProfile()

    this.setData({
      formData: {
        constitution:
          profile.constitution,

        gender:
          profile.gender,

        ageRange:
          profile.ageRange,

        pregnancyStatus:
          profile.pregnancyStatus ||
          'none',

        symptoms:
          profile.symptoms || [],

        foodPreferences:
          profile.foodPreferences || []
      },

      allergiesText:
        (profile.allergies || [])
          .join('、'),

      chronicDiseasesText:
        (
          profile.chronicDiseases ||
          []
        ).join('、'),

      medicationsText:
        (profile.medications || [])
          .join('、'),

      foodAvoidancesText:
        (
          profile.foodAvoidances ||
          []
        ).join('、'),

      constitutionOptions:
        this.markSingleOptions(
          this.data
            .constitutionOptions,
          profile.constitution,
          'label'
        ),

      genderOptions:
        this.markSingleOptions(
          this.data.genderOptions,
          profile.gender,
          'value'
        ),

      ageRangeOptions:
        this.markSingleOptions(
          this.data.ageRangeOptions,
          profile.ageRange,
          'value'
        ),

      pregnancyOptions:
        this.markSingleOptions(
          this.data
            .pregnancyOptions,
          profile.pregnancyStatus ||
            'none',
          'value'
        ),

      symptomOptions:
        this.markMultipleOptions(
          this.data.symptomOptions,
          profile.symptoms || []
        ),

      preferenceOptions:
        this.markMultipleOptions(
          this.data
            .preferenceOptions,
          profile.foodPreferences ||
            []
        )
    })
  },

  markSingleOptions(
    options,
    selectedValue,
    key
  ) {
    return options.map((item) => {
      return Object.assign(
        {},
        item,
        {
          selected:
            item[key] ===
            selectedValue
        }
      )
    })
  },

  markMultipleOptions(
    options,
    selectedValues
  ) {
    const values =
      Array.isArray(selectedValues)
        ? selectedValues
        : []

    return options.map((item) => {
      return Object.assign(
        {},
        item,
        {
          selected:
            values.indexOf(
              item.label
            ) !== -1
        }
      )
    })
  },

  selectSingleOption(event) {
    const group =
      event.currentTarget
        .dataset.group

    const field =
      event.currentTarget
        .dataset.field

    const value =
      event.currentTarget
        .dataset.value

    const optionKey =
      event.currentTarget
        .dataset.optionkey ||
      'label'

    const options =
      (
        this.data[group] || []
      ).map((item) => {
        return Object.assign(
          {},
          item,
          {
            selected:
              item[optionKey] ===
              value
          }
        )
      })

    this.setData({
      [group]: options,

      [`formData.${field}`]:
        value
    })
  },

  toggleMultipleOption(event) {
    const group =
      event.currentTarget
        .dataset.group

    const field =
      event.currentTarget
        .dataset.field

    const value =
      event.currentTarget
        .dataset.value

    const options =
      (
        this.data[group] || []
      ).map((item) => {
        if (
          item.label !== value
        ) {
          return item
        }

        return Object.assign(
          {},
          item,
          {
            selected:
              !item.selected
          }
        )
      })

    const selectedValues =
      options
        .filter((item) => {
          return item.selected
        })
        .map((item) => {
          return item.label
        })

    this.setData({
      [group]: options,

      [`formData.${field}`]:
        selectedValues
    })
  },

  onTextInput(event) {
    const key =
      event.currentTarget
        .dataset.key

    this.setData({
      [key]:
        event.detail.value
    })
  },

  saveProfile() {
    if (this.data.saving) {
      return
    }

    const formData =
      this.data.formData

    if (!formData.constitution) {
      wx.showToast({
        title: '请选择主要体质',
        icon: 'none'
      })

      return
    }

    this.setData({
      saving: true
    })

    try {
      const profile = {
        constitution:
          formData.constitution,

        gender:
          formData.gender,

        ageRange:
          formData.ageRange,

        pregnancyStatus:
          formData
            .pregnancyStatus ||
          'none',

        symptoms:
          formData.symptoms || [],

        foodPreferences:
          formData
            .foodPreferences ||
          [],

        allergies:
          splitTextList(
            this.data
              .allergiesText
          ),

        chronicDiseases:
          splitTextList(
            this.data
              .chronicDiseasesText
          ),

        medications:
          splitTextList(
            this.data
              .medicationsText
          ),

        foodAvoidances:
          splitTextList(
            this.data
              .foodAvoidancesText
          )
      }

      const savedProfile =
        saveUserProfile(profile)

      console.log(
        '用户体质档案保存成功：',
        savedProfile
      )

      wx.showToast({
        title: '档案保存成功',
        icon: 'success'
      })

      setTimeout(() => {
        wx.navigateBack({
          delta: 1
        })
      }, 700)
    } catch (error) {
      console.error(
        '用户档案保存失败：',
        error
      )

      this.setData({
        saving: false
      })

      wx.showToast({
        title: '保存失败，请重试',
        icon: 'none'
      })
    }
  }
})