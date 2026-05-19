const formatTime = date => {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = date.getHours()
  const minute = date.getMinutes()
  const second = date.getSeconds()
  return `${[year, month, day].map(formatNumber).join('/')} ${[hour, minute, second].map(formatNumber).join(':')}`
}

const formatNumber = n => {
  n = n.toString()
  return n[1] ? n : `0${n}`
}

const generateOrderNo = () => {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const random = Math.floor(Math.random() * 1000000).toString().padStart(6, '0')
  return `KD${year}${month}${day}${random}`
}

const calculatePrice = (from, to, weight, courier) => {
  const basePrice = {
    'sf': 12,
    'jd': 10,
    'zt': 8,
    'yd': 8,
    'ems': 10
  }
  const pricePerKg = {
    'sf': 6,
    'jd': 5,
    'zt': 4,
    'yd': 4,
    'ems': 5
  }
  const base = basePrice[courier] || 10
  const perKg = pricePerKg[courier] || 5
  const distanceFactor = 1 + Math.random() * 0.5
  return Math.round((base + (weight - 1) * perKg) * distanceFactor * 100) / 100
}

const debounce = (fn, delay) => {
  let timer = null
  return function(...args) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      fn.apply(this, args)
    }, delay)
  }
}

const showToast = (title, icon = 'none') => {
  wx.showToast({
    title,
    icon,
    duration: 2000
  })
}

const showLoading = (title = '加载中...') => {
  wx.showLoading({
    title,
    mask: true
  })
}

const hideLoading = () => {
  wx.hideLoading()
}

const getStorage = (key) => {
  try {
    return wx.getStorageSync(key)
  } catch (e) {
    return null
  }
}

const setStorage = (key, data) => {
  try {
    wx.setStorageSync(key, data)
    return true
  } catch (e) {
    return false
  }
}

module.exports = {
  formatTime,
  generateOrderNo,
  calculatePrice,
  debounce,
  showToast,
  showLoading,
  hideLoading,
  getStorage,
  setStorage
}
