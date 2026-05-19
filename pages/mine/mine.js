const { mockOrders, mockCoupons } = require('../../utils/mockData')
const { showToast } = require('../../utils/util')
const app = getApp()

Page({
  data: {
    userInfo: null,
    points: 128,
    couponCount: 0,
    orderCount: 0
  },

  onLoad() {
    this.loadUserData()
  },

  onShow() {
    this.loadCounts()
  },

  loadUserData() {
    const userInfo = app.globalData.userInfo
    const points = wx.getStorageSync('userPoints') || 128
    
    this.setData({
      userInfo,
      points
    })
    
    this.loadCounts()
  },

  loadCounts() {
    const orders = wx.getStorageSync('orders') || mockOrders
    const coupons = wx.getStorageSync('coupons') || mockCoupons
    const availableCoupons = coupons.filter(c => c.status === 'available')
    
    this.setData({
      orderCount: orders.length,
      couponCount: availableCoupons.length
    })
  },

  handleLogin() {
    app.login((userInfo) => {
      this.setData({ userInfo })
      showToast('登录成功', 'success')
    })
  },

  handleLogout() {
    wx.showModal({
      title: '确认退出',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          app.logout()
          this.setData({ userInfo: null })
          showToast('已退出登录')
        }
      }
    })
  },

  goToSetting() {
    showToast('设置功能开发中')
  },

  goToOrderList(e) {
    const status = e?.currentTarget?.dataset?.status || ''
    wx.navigateTo({
      url: `/pages/order/order?status=${status}`
    })
  },

  goToCoupon() {
    wx.navigateTo({
      url: '/pages/coupon/coupon'
    })
  },

  goToAddress() {
    wx.navigateTo({
      url: '/pages/address/address'
    })
  },

  goToShare() {
    wx.navigateTo({
      url: '/pages/share/share'
    })
  },

  contactService() {
    wx.showModal({
      title: '在线客服',
      content: '客服工作时间：9:00-18:00\n\n请问有什么可以帮助您的？',
      showCancel: false,
      confirmText: '知道了'
    })
  },

  callService() {
    wx.makePhoneCall({
      phoneNumber: '400-123-4567',
      fail: () => {
        showToast('拨号失败')
      }
    })
  },

  goToHelp() {
    showToast('帮助中心功能开发中')
  },

  goToAbout() {
    wx.showModal({
      title: '关于快递小哥',
      content: '版本：1.0.0\n\n快递小哥是一款便捷的寄快递服务小程序，为您提供优质的快递服务体验。',
      showCancel: false,
      confirmText: '知道了'
    })
  }
})
