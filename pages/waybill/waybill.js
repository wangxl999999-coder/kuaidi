const { mockOrders, waybillStatus } = require('../../utils/mockData')
const { showToast } = require('../../utils/util')

Page({
  data: {
    waybillNo: '',
    waybillInfo: null,
    searchHistory: []
  },

  onLoad() {
    this.loadSearchHistory()
  },

  loadSearchHistory() {
    const history = wx.getStorageSync('waybillHistory') || []
    this.setData({ searchHistory: history })
  },

  onInput(e) {
    this.setData({ waybillNo: e.detail.value })
  },

  clearInput() {
    this.setData({ 
      waybillNo: '',
      waybillInfo: null
    })
  },

  scanCode() {
    wx.scanCode({
      success: (res) => {
        this.setData({ waybillNo: res.result })
        this.searchWaybill()
      },
      fail: () => {
        showToast('扫码失败')
      }
    })
  },

  searchWaybill() {
    const { waybillNo } = this.data
    
    if (!waybillNo.trim()) {
      showToast('请输入快递单号')
      return
    }

    wx.showLoading({ title: '查询中...' })

    setTimeout(() => {
      wx.hideLoading()
      
      let waybillInfo = mockOrders.find(o => o.waybillNo === waybillNo)
      
      if (!waybillInfo) {
        waybillInfo = {
          waybillNo: waybillNo,
          courier: '顺丰速运',
          status: 'shipping',
          statusText: '运输中',
          timeline: waybillStatus
        }
      }

      this.setData({ waybillInfo })
      this.saveSearchHistory(waybillInfo)
    }, 800)
  },

  saveSearchHistory(waybillInfo) {
    const historyItem = {
      id: Date.now(),
      waybillNo: waybillInfo.waybillNo,
      statusText: waybillInfo.statusText,
      searchTime: new Date().toLocaleString()
    }

    let history = wx.getStorageSync('waybillHistory') || []
    
    history = history.filter(h => h.waybillNo !== waybillInfo.waybillNo)
    
    history.unshift(historyItem)
    history = history.slice(0, 10)
    
    wx.setStorageSync('waybillHistory', history)
    this.setData({ searchHistory: history })
  },

  searchHistoryItem(e) {
    const waybillNo = e.currentTarget.dataset.no
    this.setData({ waybillNo })
    this.searchWaybill()
  },

  clearHistory() {
    wx.showModal({
      title: '确认清空',
      content: '确定要清空查询记录吗？',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('waybillHistory')
          this.setData({ searchHistory: [] })
          showToast('已清空')
        }
      }
    })
  }
})
