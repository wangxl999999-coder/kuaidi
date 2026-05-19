const { couriers, goodsTypes, mockCoupons, mockAddresses } = require('../../utils/mockData')
const { calculatePrice, showToast, generateOrderNo } = require('../../utils/util')

Page({
  data: {
    couriers,
    goodsTypes,
    paymentMethods: [
      { id: 'wechat', name: '微信支付', icon: '💚' },
      { id: 'balance', name: '余额支付', icon: '💰' },
      { id: 'cod', name: '到付', icon: '📦' }
    ],
    formData: {
      from: {},
      to: {},
      courierId: '',
      goodsType: '',
      weight: '1',
      remark: '',
      appointDate: '',
      appointTime: '',
      paymentMethod: 'wechat'
    },
    goodsTypeIndex: -1,
    selectedCoupon: null,
    availableCoupons: [],
    basePrice: 0,
    totalPrice: 0,
    canSubmit: false
  },

  onLoad() {
    this.loadAvailableCoupons()
    this.loadDefaultAddresses()
  },

  onShow() {
    const selectedCoupon = wx.getStorageSync('selectedCoupon')
    if (selectedCoupon) {
      this.setData({ selectedCoupon })
      wx.removeStorageSync('selectedCoupon')
      this.calculatePrice()
    }
  },

  loadAvailableCoupons() {
    const availableCoupons = mockCoupons.filter(c => c.status === 'available')
    this.setData({ availableCoupons })
  },

  loadDefaultAddresses() {
    const defaultAddress = mockAddresses.find(a => a.isDefault)
    if (defaultAddress) {
      const from = {
        name: defaultAddress.name,
        phone: defaultAddress.phone,
        address: `${defaultAddress.province}${defaultAddress.city}${defaultAddress.district}${defaultAddress.address}`
      }
      this.setData({ 'formData.from': from })
    }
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
        this.setData({ [`formData.${type}`]: address })
        this.calculatePrice()
        this.checkCanSubmit()
      },
      fail: () => {
        showToast('获取地址失败，请重试')
      }
    })
  },

  selectCourier(e) {
    const courierId = e.currentTarget.dataset.id
    this.setData({ 'formData.courierId': courierId })
    this.calculatePrice()
    this.checkCanSubmit()
  },

  onGoodsTypeChange(e) {
    const index = e.detail.value
    const goodsType = goodsTypes[index].name
    this.setData({ 
      goodsTypeIndex: index,
      'formData.goodsType': goodsType 
    })
    this.checkCanSubmit()
  },

  onWeightInput(e) {
    const weight = e.detail.value
    this.setData({ 'formData.weight': weight || '1' })
    this.calculatePrice()
  },

  onRemarkInput(e) {
    this.setData({ 'formData.remark': e.detail.value })
  },

  onDateChange(e) {
    this.setData({ 'formData.appointDate': e.detail.value })
    this.checkCanSubmit()
  },

  onTimeChange(e) {
    this.setData({ 'formData.appointTime': e.detail.value })
    this.checkCanSubmit()
  },

  selectPayment(e) {
    this.setData({ 'formData.paymentMethod': e.currentTarget.dataset.id })
  },

  selectCoupon() {
    wx.setStorageSync('couponType', 'select')
    wx.navigateTo({
      url: '/pages/coupon/coupon?select=1'
    })
  },

  calculatePrice() {
    const { formData } = this.data
    if (!formData.courierId || !formData.from.address || !formData.to.address) {
      this.setData({ basePrice: 0, totalPrice: 0 })
      return
    }

    const weight = parseFloat(formData.weight) || 1
    const basePrice = calculatePrice(formData.from, formData.to, weight, formData.courierId)
    
    let totalPrice = basePrice
    if (this.data.selectedCoupon) {
      if (basePrice >= this.data.selectedCoupon.minAmount) {
        totalPrice = Math.max(0, basePrice - this.data.selectedCoupon.value)
      } else {
        showToast(`订单金额满${this.data.selectedCoupon.minAmount}元才能使用该优惠券`)
        this.setData({ selectedCoupon: null })
      }
    }

    this.setData({ 
      basePrice: basePrice.toFixed(2),
      totalPrice: totalPrice.toFixed(2)
    })
  },

  checkCanSubmit() {
    const { formData } = this.data
    const canSubmit = !!(
      formData.from.name &&
      formData.to.name &&
      formData.courierId &&
      formData.goodsType &&
      formData.weight &&
      formData.appointDate &&
      formData.appointTime
    )
    this.setData({ canSubmit })
  },

  submitOrder() {
    if (!this.data.canSubmit) return

    const app = getApp()
    if (!app.globalData.isLogin) {
      showToast('请先登录')
      setTimeout(() => {
        wx.switchTab({
          url: '/pages/mine/mine'
        })
      }, 1500)
      return
    }

    wx.showModal({
      title: '确认下单',
      content: `预估运费：¥${this.data.totalPrice}`,
      success: (res) => {
        if (res.confirm) {
          this.createOrder()
        }
      }
    })
  },

  createOrder() {
    wx.showLoading({ title: '下单中...' })
    
    setTimeout(() => {
      wx.hideLoading()
      
      const order = {
        id: Date.now().toString(),
        orderNo: generateOrderNo(),
        status: 'pending',
        statusText: '待取件',
        courier: couriers.find(c => c.id === this.data.formData.courierId)?.name,
        courierId: this.data.formData.courierId,
        waybillNo: '',
        from: this.data.formData.from,
        to: this.data.formData.to,
        goods: this.data.formData.goodsType,
        weight: parseFloat(this.data.formData.weight),
        price: parseFloat(this.data.totalPrice),
        createTime: new Date().toLocaleString(),
        timeline: []
      }

      const orders = wx.getStorageSync('orders') || []
      orders.unshift(order)
      wx.setStorageSync('orders', orders)

      if (this.data.selectedCoupon) {
        const coupons = wx.getStorageSync('coupons') || mockCoupons
        const updatedCoupons = coupons.map(c => {
          if (c.id === this.data.selectedCoupon.id) {
            return { ...c, status: 'used' }
          }
          return c
        })
        wx.setStorageSync('coupons', updatedCoupons)
      }

      showToast('下单成功', 'success')
      
      setTimeout(() => {
        wx.redirectTo({
          url: `/pages/orderDetail/orderDetail?id=${order.id}`
        })
      }, 1500)
    }, 1000)
  }
})
