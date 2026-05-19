const { mockOrders } = require('../../utils/mockData')
const { showToast } = require('../../utils/util')

Page({
  data: {
    order: null
  },

  onLoad(options) {
    this.loadOrderDetail(options.id)
  },

  loadOrderDetail(orderId) {
    const orders = wx.getStorageSync('orders') || mockOrders
    const order = orders.find(o => o.id === orderId)
    
    if (order) {
      this.setData({ order })
    } else {
      showToast('订单不存在')
    }
  },

  cancelOrder() {
    wx.showModal({
      title: '确认取消',
      content: '确定要取消该订单吗？',
      success: (res) => {
        if (res.confirm) {
          this.doCancelOrder()
        }
      }
    })
  },

  doCancelOrder() {
    wx.showLoading({ title: '取消中...' })
    
    setTimeout(() => {
      wx.hideLoading()
      
      const orders = wx.getStorageSync('orders') || mockOrders
      const updatedOrders = orders.map(o => {
        if (o.id === this.data.order.id) {
          return { ...o, status: 'cancelled', statusText: '已取消' }
        }
        return o
      })
      
      wx.setStorageSync('orders', updatedOrders)
      
      const updatedOrder = updatedOrders.find(o => o.id === this.data.order.id)
      this.setData({ order: updatedOrder })
      
      showToast('订单已取消', 'success')
    }, 800)
  },

  contactService() {
    wx.showModal({
      title: '联系客服',
      content: '客服电话：400-123-4567\n工作时间：9:00-18:00',
      showCancel: false,
      confirmText: '知道了'
    })
  }
})
