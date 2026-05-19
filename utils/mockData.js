const couriers = [
  { id: 'sf', name: '顺丰速运', logo: '🚀', price: 12, desc: '次日达，时效快' },
  { id: 'jd', name: '京东物流', logo: '📦', price: 10, desc: '上门取件快' },
  { id: 'zt', name: '中通快递', logo: '🚚', price: 8, desc: '性价比高' },
  { id: 'yd', name: '韵达快递', logo: '🛵', price: 8, desc: '覆盖广' },
  { id: 'ems', name: 'EMS', logo: '✉️', price: 10, desc: '邮政覆盖全国' }
]

const waybillStatus = [
  { time: '2024-01-15 14:30', status: '快件已签收', location: '北京市朝阳区', desc: '感谢使用快递小哥服务' },
  { time: '2024-01-15 08:20', status: '派送中', location: '北京市朝阳区营业点', desc: '快递员张师傅正在派送' },
  { time: '2024-01-15 06:00', status: '到达目的地', location: '北京转运中心', desc: '快件已到达北京' },
  { time: '2024-01-14 18:30', status: '运输中', location: '上海转运中心', desc: '快件已发出' },
  { time: '2024-01-14 15:00', status: '已揽收', location: '上海市浦东新区', desc: '快递员已取件' }
]

const mockOrders = [
  {
    id: '1',
    orderNo: 'KD20240115000001',
    status: 'delivered',
    statusText: '已签收',
    courier: '顺丰速运',
    courierId: 'sf',
    waybillNo: 'SF1234567890123',
    from: { name: '张三', phone: '138****1234', address: '上海市浦东新区张江高科技园区' },
    to: { name: '李四', phone: '139****5678', address: '北京市朝阳区望京SOHO' },
    goods: '电子产品',
    weight: 2.5,
    price: 28,
    createTime: '2024-01-14 15:00',
    timeline: waybillStatus
  },
  {
    id: '2',
    orderNo: 'KD20240115000002',
    status: 'shipping',
    statusText: '运输中',
    courier: '京东物流',
    courierId: 'jd',
    waybillNo: 'JD9876543210987',
    from: { name: '王五', phone: '137****9012', address: '广州市天河区珠江新城' },
    to: { name: '赵六', phone: '136****3456', address: '深圳市南山区科技园' },
    goods: '服装',
    weight: 1.2,
    price: 15,
    createTime: '2024-01-15 10:30',
    timeline: waybillStatus.slice(2)
  },
  {
    id: '3',
    orderNo: 'KD20240115000003',
    status: 'pending',
    statusText: '待取件',
    courier: '中通快递',
    courierId: 'zt',
    waybillNo: '',
    from: { name: '小明', phone: '135****7890', address: '杭州市西湖区' },
    to: { name: '小红', phone: '134****2345', address: '南京市鼓楼区' },
    goods: '食品',
    weight: 3,
    price: 18,
    createTime: '2024-01-15 14:00',
    timeline: []
  }
]

const mockCoupons = [
  { id: 1, name: '新人专享券', value: 10, minAmount: 30, expireDate: '2024-02-15', status: 'available', type: '新人' },
  { id: 2, name: '首单立减券', value: 5, minAmount: 20, expireDate: '2024-01-31', status: 'available', type: '通用' },
  { id: 3, name: '满减优惠券', value: 8, minAmount: 50, expireDate: '2024-02-28', status: 'used', type: '通用' },
  { id: 4, name: '分享奖励券', value: 1, minAmount: 0, expireDate: '2024-03-01', status: 'available', type: '分享' },
  { id: 5, name: '签到奖励券', value: 3, minAmount: 15, expireDate: '2024-01-25', status: 'expired', type: '签到' }
]

const mockAddresses = [
  { id: 1, name: '张三', phone: '13812345678', province: '上海市', city: '上海市', district: '浦东新区', address: '张江高科技园区博云路2号', isDefault: true },
  { id: 2, name: '张三', phone: '13812345678', province: '北京市', city: '北京市', district: '朝阳区', address: '望京SOHO T3', isDefault: false },
  { id: 3, name: '李四', phone: '13987654321', province: '广东省', city: '广州市', district: '天河区', address: '珠江新城花城大道88号', isDefault: false }
]

const signInDays = [
  { day: 1, reward: 5, signed: true },
  { day: 2, reward: 5, signed: true },
  { day: 3, reward: 10, signed: true },
  { day: 4, reward: 10, signed: false },
  { day: 5, reward: 15, signed: false },
  { day: 6, reward: 15, signed: false },
  { day: 7, reward: 30, signed: false }
]

const goodsTypes = [
  { id: '1', name: '电子产品', icon: '📱' },
  { id: '2', name: '服装鞋帽', icon: '👕' },
  { id: '3', name: '食品生鲜', icon: '🍎' },
  { id: '4', name: '文件资料', icon: '📄' },
  { id: '5', name: '日用品', icon: '🧴' },
  { id: '6', name: '其他', icon: '📦' }
]

module.exports = {
  couriers,
  waybillStatus,
  mockOrders,
  mockCoupons,
  mockAddresses,
  signInDays,
  goodsTypes
}
