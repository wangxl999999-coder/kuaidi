const { mockCoupons } = require('../../utils/mockData')
const { showToast } = require('../../utils/util')

Page({
  data: {
    tabs: [
      { name: '可使用', key: 'available', count: 0 },
      { name: '已使用', key: 'used', count: 0 },
      { name: '已过期', key: 'expired', count: 0 }
    ],
    currentTab: 'available',
    coupons: [],
    filteredCoupons: [],
    isSelectMode: false
  },

  onLoad(options) {
    const isSelectMode = options.select === '1'
    this.setData({ isSelectMode })
    this.loadCoupons()
  },

  loadCoupons() {
    const coupons = wx.getStorageSync('coupons') || mockCoupons
    
    const tabs = this.data.tabs.map(tab => ({
      ...tab,
      count: coupons.filter(c => c.status === tab.key).length
    }))
    
    this.setData({ coupons, tabs })
    this.filterCoupons()
  },

  switchTab(e) {
    const key = e.currentTarget.dataset.key
    this.setData({ currentTab: key })
    this.filterCoupons()
  },

  filterCoupons() {
    const { coupons, currentTab } = this.data
    const filtered = coupons.filter(c => c.status === currentTab)
    this.setData({ filteredCoupons: filtered })
  },

  selectCoupon(e) {
    if (!this.data.isSelectMode) return
    
    const couponId = e.currentTarget.dataset.id
    const coupon = this.data.filteredCoupons.find(c => c.id === couponId)
    
    if (coupon) {
      wx.setStorageSync('selectedCoupon', coupon)
      showToast('已选择优惠券', 'success')
      setTimeout(() => {
        wx.navigateBack()
      }, 1000)
    }
  },

  goToWelfare() {
    wx.switchTab({
      url: '/pages/welfare/welfare'
    })
  }
})
