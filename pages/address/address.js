const { mockAddresses } = require('../../utils/mockData')
const { showToast } = require('../../utils/util')

Page({
  data: {
    addressList: []
  },

  onLoad() {
    this.loadAddressList()
  },

  onShow() {
    this.loadAddressList()
  },

  loadAddressList() {
    const addressList = wx.getStorageSync('addressList') || mockAddresses
    this.setData({ addressList })
  },

  addAddress() {
    wx.navigateTo({
      url: '/pages/addressEdit/addressEdit'
    })
  },

  editAddress(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/addressEdit/addressEdit?id=${id}`
    })
  },

  deleteAddress(e) {
    const id = e.currentTarget.dataset.id
    
    wx.showModal({
      title: '确认删除',
      content: '确定要删除该地址吗？',
      success: (res) => {
        if (res.confirm) {
          this.doDeleteAddress(id)
        }
      }
    })
  },

  doDeleteAddress(id) {
    let addressList = this.data.addressList.filter(a => a.id !== id)
    
    const hasDefault = addressList.some(a => a.isDefault)
    if (!hasDefault && addressList.length > 0) {
      addressList[0].isDefault = true
    }
    
    wx.setStorageSync('addressList', addressList)
    this.setData({ addressList })
    showToast('删除成功', 'success')
  },

  setDefault(e) {
    const id = e.currentTarget.dataset.id
    let addressList = this.data.addressList.map(a => ({
      ...a,
      isDefault: a.id === id
    }))
    
    wx.setStorageSync('addressList', addressList)
    this.setData({ addressList })
    showToast('设置成功', 'success')
  },

  selectAddress(e) {
    const pages = getCurrentPages()
    const prevPage = pages[pages.length - 2]
    
    if (prevPage && prevPage.selectAddress) {
      const id = e.currentTarget.dataset.id
      const address = this.data.addressList.find(a => a.id === id)
      prevPage.selectAddress(address)
      wx.navigateBack()
    }
  }
})
