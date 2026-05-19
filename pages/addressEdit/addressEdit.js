const { mockAddresses } = require('../../utils/mockData')
const { showToast } = require('../../utils/util')

Page({
  data: {
    id: null,
    formData: {
      name: '',
      phone: '',
      province: '',
      city: '',
      district: '',
      address: '',
      isDefault: false
    }
  },

  onLoad(options) {
    if (options.id) {
      this.setData({ id: options.id })
      this.loadAddress(options.id)
    }
  },

  loadAddress(id) {
    const addressList = wx.getStorageSync('addressList') || mockAddresses
    const address = addressList.find(a => a.id == id)
    
    if (address) {
      this.setData({ formData: address })
    }
  },

  onInput(e) {
    const field = e.currentTarget.dataset.field
    const value = e.detail.value
    this.setData({ [`formData.${field}`]: value })
  },

  onSwitchChange(e) {
    this.setData({ 'formData.isDefault': e.detail.value })
  },

  chooseRegion() {
    wx.chooseLocation({
      success: (res) => {
        this.setData({
          'formData.province': '上海市',
          'formData.city': '上海市',
          'formData.district': '浦东新区',
          'formData.address': res.address || ''
        })
      },
      fail: () => {
        wx.showActionSheet({
          itemList: ['北京市', '上海市', '广州市', '深圳市', '杭州市'],
          success: (res) => {
            const city = ['北京市', '上海市', '广州市', '深圳市', '杭州市'][res.tapIndex]
            this.setData({
              'formData.province': city,
              'formData.city': city,
              'formData.district': 'XX区'
            })
          }
        })
      }
    })
  },

  saveAddress() {
    const { formData, id } = this.data
    
    if (!formData.name.trim()) {
      showToast('请输入收货人姓名')
      return
    }
    
    if (!formData.phone.trim() || !/^1\d{10}$/.test(formData.phone)) {
      showToast('请输入正确的手机号')
      return
    }
    
    if (!formData.province) {
      showToast('请选择所在地区')
      return
    }
    
    if (!formData.address.trim()) {
      showToast('请输入详细地址')
      return
    }

    wx.showLoading({ title: '保存中...' })

    setTimeout(() => {
      wx.hideLoading()
      
      let addressList = wx.getStorageSync('addressList') || mockAddresses
      
      if (formData.isDefault) {
        addressList = addressList.map(a => ({ ...a, isDefault: false }))
      }
      
      if (id) {
        addressList = addressList.map(a => {
          if (a.id == id) {
            return { ...a, ...formData }
          }
          return a
        })
      } else {
        const newAddress = {
          ...formData,
          id: Date.now()
        }
        if (addressList.length === 0) {
          newAddress.isDefault = true
        }
        addressList.unshift(newAddress)
      }
      
      wx.setStorageSync('addressList', addressList)
      
      showToast('保存成功', 'success')
      
      setTimeout(() => {
        wx.navigateBack()
      }, 1000)
    }, 800)
  }
})
