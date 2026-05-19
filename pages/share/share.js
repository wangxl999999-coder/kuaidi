const { showToast } = require('../../utils/util')

Page({
  data: {
    inviteCode: 'KD20240115',
    inviteCount: 5,
    rewardAmount: 50,
    usedCount: 3
  },

  onLoad() {
    this.loadShareData()
  },

  loadShareData() {
    const shareData = wx.getStorageSync('shareData') || {}
    this.setData({
      inviteCount: shareData.inviteCount || 5,
      rewardAmount: shareData.rewardAmount || 50,
      usedCount: shareData.usedCount || 3
    })
  },

  copyCode() {
    wx.setClipboardData({
      data: this.data.inviteCode,
      success: () => {
        showToast('邀请码已复制', 'success')
      }
    })
  },

  onShareAppMessage() {
    return {
      title: '寄快递就用快递小哥，新人首单立减10元！',
      path: '/pages/index/index?inviteCode=' + this.data.inviteCode,
      imageUrl: ''
    }
  },

  onShareTimeline() {
    return {
      title: '快递小哥 - 便捷寄快递，新人首单立减10元！',
      query: 'inviteCode=' + this.data.inviteCode,
      imageUrl: ''
    }
  }
})
