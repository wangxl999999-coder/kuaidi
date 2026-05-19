const { signInDays, mockCoupons } = require('../../utils/mockData')
const { showToast } = require('../../utils/util')

Page({
  data: {
    points: 128,
    todaySigned: false,
    signedDays: 3,
    signInDays: signInDays,
    videoCounts: {
      short: 0,
      long: 0
    },
    exchangeCoupons: [
      { id: 1, value: 3, minAmount: 20, points: 50 },
      { id: 2, value: 5, minAmount: 30, points: 100 },
      { id: 3, value: 10, minAmount: 50, points: 200 },
      { id: 4, value: 20, minAmount: 100, points: 350 }
    ]
  },

  onLoad() {
    this.loadUserData()
  },

  loadUserData() {
    const points = wx.getStorageSync('userPoints') || 128
    const todaySigned = wx.getStorageSync('todaySigned') || false
    const videoCounts = wx.getStorageSync('videoCounts') || { short: 0, long: 0 }
    
    let signInDays = this.data.signInDays
    const signedDays = wx.getStorageSync('signedDays') || 3
    signInDays = signInDays.map((d, i) => ({
      ...d,
      signed: i < signedDays,
      day: d.day
    }))

    this.setData({
      points,
      todaySigned,
      signedDays,
      videoCounts,
      signInDays
    })
  },

  handleSignIn() {
    if (this.data.todaySigned) return

    wx.showLoading({ title: '签到中...' })

    setTimeout(() => {
      wx.hideLoading()
      
      const signedDays = this.data.signInDays.filter(d => d.signed).length
      const todayReward = this.data.signInDays[signedDays].reward
      
      const newPoints = this.data.points + todayReward
      const newSignInDays = [...this.data.signInDays]
      newSignInDays[signedDays].signed = true

      this.setData({
        points: newPoints,
        todaySigned: true,
        signedDays: signedDays + 1,
        signInDays: newSignInDays
      })

      wx.setStorageSync('userPoints', newPoints)
      wx.setStorageSync('todaySigned', true)
      wx.setStorageSync('signedDays', signedDays + 1)

      showToast(`签到成功 +${todayReward}积分`, 'success')
    }, 800)
  },

  watchVideo(e) {
    const type = e.currentTarget.dataset.type
    const { videoCounts } = this.data
    
    if (type === 5 && videoCounts.short >= 3) {
      showToast('今日观看次数已用完')
      return
    }
    
    if (type === 15 && videoCounts.long >= 1) {
      showToast('今日观看次数已用完')
      return
    }

    wx.showLoading({ title: '加载视频...' })

    setTimeout(() => {
      wx.hideLoading()
      
      wx.showModal({
        title: '观看视频',
        content: type === 5 ? '观看短视频获得5积分' : '观看长视频获得15积分和3元优惠券',
        success: (res) => {
          if (res.confirm) {
            this.completeVideo(type)
          }
        }
      })
    }, 1000)
  },

  completeVideo(type) {
    wx.showLoading({ title: '发放奖励中...' })

    setTimeout(() => {
      wx.hideLoading()
      
      let newPoints = this.data.points
      const newVideoCounts = { ...this.data.videoCounts }

      if (type === 5) {
        newPoints += 5
        newVideoCounts.short++
      } else {
        newPoints += 15
        newVideoCounts.long++
        
        const newCoupon = {
          id: Date.now(),
          name: '视频奖励券',
          value: 3,
          minAmount: 15,
          expireDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
          status: 'available',
          type: '奖励'
        }
        
        const coupons = wx.getStorageSync('coupons') || mockCoupons
        coupons.unshift(newCoupon)
        wx.setStorageSync('coupons', coupons)
      }

      this.setData({
        points: newPoints,
        videoCounts: newVideoCounts
      })

      wx.setStorageSync('userPoints', newPoints)
      wx.setStorageSync('videoCounts', newVideoCounts)

      showToast(type === 5 ? '获得5积分' : '获得15积分 + 3元优惠券', 'success')
    }, 1500)
  },

  exchangeCoupon(e) {
    const couponId = e.currentTarget.dataset.id
    const coupon = this.data.exchangeCoupons.find(c => c.id === couponId)

    if (this.data.points < coupon.points) {
      showToast('积分不足')
      return
    }

    wx.showModal({
      title: '确认兑换',
      content: `使用${coupon.points}积分兑换${coupon.value}元优惠券？`,
      success: (res) => {
        if (res.confirm) {
          this.doExchange(coupon)
        }
      }
    })
  },

  doExchange(coupon) {
    wx.showLoading({ title: '兑换中...' })

    setTimeout(() => {
      wx.hideLoading()
      
      const newPoints = this.data.points - coupon.points
      
      const newCoupon = {
        id: Date.now(),
        name: '积分兑换券',
        value: coupon.value,
        minAmount: coupon.minAmount,
        expireDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
        status: 'available',
        type: '兑换'
      }
      
      const coupons = wx.getStorageSync('coupons') || mockCoupons
      coupons.unshift(newCoupon)
      wx.setStorageSync('coupons', coupons)
      wx.setStorageSync('userPoints', newPoints)

      this.setData({ points: newPoints })

      showToast('兑换成功', 'success')
    }, 800)
  },

  goToShare() {
    wx.navigateTo({
      url: '/pages/share/share'
    })
  },

  goToNewUser() {
    showToast('新人专享活动')
  },

  goToDailyTask() {
    showToast('每日任务功能开发中')
  },

  goToVip() {
    showToast('会员中心功能开发中')
  }
})
