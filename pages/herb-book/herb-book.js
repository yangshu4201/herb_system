const HERBS_DATA = require('../../data/herbs.js')

Page({
  data: {
    herbs: [],
    columns: [[], [], [], []],
    searchText: '',
    showModal: false,
    selectedHerb: null
  },

  onLoad() {
    this.loadHerbs()
  },

  loadHerbs() {
    const herbs = HERBS_DATA.herbs
    this.setData({ herbs })
    this.renderWaterfall(herbs)
  },

  renderWaterfall(items) {
    const columns = [[], [], [], []]
    const heights = [0, 0, 0, 0]

    items.forEach((item, index) => {
      const minHeight = Math.min(...heights)
      const minIndex = heights.indexOf(minHeight)
      columns[minIndex].push(item)
      heights[minIndex] += 260
    })

    this.setData({ columns })
  },

  onSearchInput(e) {
    this.setData({ searchText: e.detail.value })
  },

  onSearch() {
    const keyword = this.data.searchText.trim()
    if (!keyword) {
      this.loadHerbs()
      return
    }

    const filtered = this.data.herbs.filter(herb => {
      return (
        herb.name.includes(keyword) ||
        herb.pinyin.includes(keyword.toLowerCase()) ||
        herb.effects.includes(keyword) ||
        herb.description.includes(keyword)
      )
    })

    this.renderWaterfall(filtered)
  },

  onHerbTap(e) {
    const herb = e.currentTarget.dataset.herb
    this.setData({
      showModal: true,
      selectedHerb: herb
    })
  },

  closeModal() {
    this.setData({
      showModal: false,
      selectedHerb: null
    })
  },

  stopPropagation() {},

  goHome() {
    wx.navigateBack({
      delta: 1,
      fail: () => {
        wx.switchTab({
          url: '/pages/index/index'
        })
      }
    })
  }
})