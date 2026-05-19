const { couriers } = require('../../utils/mockData')
const { calculatePrice, showToast } = require('../../utils/util')

Page({
  data: {
    fromAddress: {},
    toAddress: {},
    weight: '1',
    canQuery: false,
    priceResults: [],
    historyList: [],
    showHistory: true
  },

  onLoad() {
    this.loadHistory()
  },

  loadHistory() {
    const history = wx.getStorageSync('priceHistory') || []
    this.setData({ historyList: history })
  },

  chooseAddress(e) {
    const type = e.currentTarget.dataset.type
    wx.chooseAddress({
      success: (res) => {
        const address = {
          name: res.userName,
          phone: res.telNumber,
          address: `${res.provinceName}${res.cityName}${res.countyName}${res.detailInfo}`
        }
        this.setData({ [`${type}Address`]: address })
        this.checkCanQuery()
      },
      fail: () => {
        showToast('获取地址失败')
      }
    })
  },

  changeWeight(e) {
    const type = e.currentTarget.dataset.type
    let weight = parseFloat(this.data.weight) || 1
    
    if (type === 'minus') {
      weight = Math.max(0.1, weight - 0.5)
    } else {
      weight = Math.min(50, weight + 0.5)
    }
    
    this.setData({ weight: weight.toFixed(1) })
  },

  onWeightInput(e) {
    let weight = parseFloat(e.detail.value) || 0.1
    weight = Math.max(0.1, Math.min(50, weight))
    this.setData({ weight: weight.toFixed(1) })
  },

  checkCanQuery() {
    const canQuery = !!(
      this.data.fromAddress.address &&
      this.data.toAddress.address &&
      this.data.weight
    )
    this.setData({ canQuery })
  },

  queryPrice() {
    if (!this.data.canQuery) return

    wx.showLoading({ title: '查询中...' })

    setTimeout(() => {
      wx.hideLoading()
      
      const results = couriers.map(courier => {
        const price = calculatePrice(
          this.data.fromAddress,
          this.data.toAddress,
          parseFloat(this.data.weight),
          courier.id
        )
        return {
          id: courier.id,
          name: courier.name,
          logo: courier.logo,
          price: price.toFixed(2),
          time: this.getEstimatedTime(),
          desc: courier.desc
        }
      })

      this.setData({ priceResults: results })
      this.saveHistory()
    }, 800)
  },

  getEstimatedTime() {
    const days = Math.floor(Math.random() * 3) + 1
    return `预计${days}天送达`
  },

  saveHistory() {
    const { fromAddress, toAddress, weight } = this.data
    const historyItem = {
      id: Date.now(),
      from: fromAddress.address.slice(0, 10) + '...',
      to: toAddress.address.slice(0, 10) + '...',
      weight: weight,
      time: new Date().toLocaleDateString()
    }

    let history = wx.getStorageSync('priceHistory') || []
    history.unshift(historyItem)
    history = history.slice(0, 10)
    wx.setStorageSync('priceHistory', history)
    
    this.setData({ historyList: history })
  },

  clearHistory() {
    wx.showModal({
      title: '确认清空',
      content: '确定要清空历史记录吗？',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('priceHistory')
          this.setData({ historyList: [] })
          showToast('已清空')
        }
      }
    })
  },

  selectHistory(e) {
    showToast('功能开发中')
  }
})
