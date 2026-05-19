const { mockOrders } = require('../../utils/mockData')

Page({
  data: {
    tabs: [
      { name: '全部', key: '' },
      { name: '待取件', key: 'pending' },
      { name: '运输中', key: 'shipping' },
      { name: '已完成', key: 'delivered' },
      { name: '已取消', key: 'cancelled' }
    ],
    currentTab: '',
    orders: [],
    filteredOrders: []
  },

  onLoad(options) {
    const status = options.status || ''
    this.setData({ currentTab: status })
    this.loadOrders()
  },

  onShow() {
    this.loadOrders()
  },

  loadOrders() {
    const orders = wx.getStorageSync('orders') || mockOrders
    this.setData({ orders })
    this.filterOrders()
  },

  switchTab(e) {
    const key = e.currentTarget.dataset.key
    this.setData({ currentTab: key })
    this.filterOrders()
  },

  filterOrders() {
    const { orders, currentTab } = this.data
    const filtered = currentTab 
      ? orders.filter(o => o.status === currentTab)
      : orders
    
    this.setData({ filteredOrders: filtered })
  },

  goToDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/orderDetail/orderDetail?id=${id}`
    })
  },

  goToSend() {
    wx.switchTab({
      url: '/pages/index/index'
    })
  }
})
