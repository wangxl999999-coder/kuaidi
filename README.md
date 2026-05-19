# 快递小哥 - 微信小程序

一个功能完整的寄快递微信小程序，提供在线下单、查运费、查物流、福利中心等功能。

## 功能特性

### 📦 寄快递（首页）
- 选择寄件/收件地址
- 选择物流服务商（顺丰、京东、中通、韵达、EMS）
- 填写物品信息（类型、重量、备注）
- 预约取件时间
- 选择优惠券
- 在线支付
- 运费预估

### 💰 查运费
- 根据寄收地址和重量估算快递价格
- 支持多物流商比价
- 查询历史记录

### 🚚 运单查询
- 输入快递单号查询物流信息
- 扫码条形码查询
- 物流轨迹展示
- 查询历史记录

### 🎁 福利中心
- 每日签到领积分
- 观看激励视频得奖励
- 积分兑换优惠券
- 邀请好友得奖励
- 新人专享福利

### 👤 我的
- 用户登录/注册
- 我的订单列表
- 优惠券管理
- 地址管理
- 在线客服
- 电话客服

### 🌟 分享功能
- 生成分享海报
- 邀请码复制
- 好友关系绑定
- 双方各得1元优惠券奖励

## 项目结构

```
kuaidi/
├── app.js                 # 小程序入口文件
├── app.json               # 小程序配置文件
├── app.wxss               # 全局样式文件
├── sitemap.json           # 站点地图配置
├── utils/                 # 工具函数
│   ├── util.js            # 通用工具函数
│   └── mockData.js        # 模拟数据
├── pages/                 # 页面目录
│   ├── index/             # 首页 - 寄快递
│   ├── price/             # 查运费
│   ├── waybill/           # 运单查询
│   ├── welfare/           # 福利中心
│   ├── mine/              # 我的
│   ├── order/             # 订单列表
│   ├── orderDetail/       # 订单详情
│   ├── coupon/            # 优惠券
│   ├── address/           # 地址管理
│   ├── addressEdit/       # 地址编辑
│   └── share/             # 分享邀请
└── images/                # 图片资源目录
    ├── tabbar/            # tabBar图标
    └── icons/             # 通用图标
```

## 技术栈

- 微信小程序原生开发
- WXML + WXSS + JavaScript
- 本地存储（wx.setStorageSync / wx.getStorageSync）
- 微信API（chooseAddress、scanCode、chooseLocation等）

## 开发说明

### 1. 环境准备
- 安装微信开发者工具
- 注册微信小程序账号

### 2. 导入项目
- 打开微信开发者工具
- 选择"导入项目"
- 选择项目目录 `d:\my\zhongq\kuaidi`
- 填写AppID（测试可使用测试号）

### 3. 运行项目
- 点击编译按钮
- 在模拟器中预览效果
- 可使用真机调试功能在手机上测试

## 核心功能说明

### 模拟数据
项目使用 `utils/mockData.js` 提供模拟数据，包括：
- 物流商列表
- 模拟订单数据
- 优惠券数据
- 地址数据
- 签到数据

### 数据存储
所有用户数据都存储在本地缓存中：
- 用户信息：`userInfo`
- 积分数据：`userPoints`
- 订单列表：`orders`
- 优惠券：`coupons`
- 地址列表：`addressList`
- 查询历史：`priceHistory`、`waybillHistory`

### 工具函数
`utils/util.js` 提供以下功能：
- 订单号生成
- 运费计算
- 防抖函数
- Toast提示
- 存储操作封装

## 页面路由

| 页面路径 | 页面说明 |
|---------|---------|
| pages/index/index | 寄快递首页 |
| pages/price/price | 查运费 |
| pages/waybill/waybill | 运单查询 |
| pages/welfare/welfare | 福利中心 |
| pages/mine/mine | 我的 |
| pages/order/order | 订单列表 |
| pages/orderDetail/orderDetail | 订单详情 |
| pages/coupon/coupon | 优惠券 |
| pages/address/address | 地址管理 |
| pages/addressEdit/addressEdit | 地址编辑 |
| pages/share/share | 分享邀请 |

## 注意事项

1. **图片资源**：项目中的图标使用emoji占位，实际开发需要替换为真实图片
2. **云开发**：项目预留了微信云开发接口，可接入真实后端
3. **支付功能**：支付功能为模拟，实际需要对接微信支付API
4. **地理位置**：需要在小程序后台配置地理位置权限
5. **扫码功能**：需要配置扫码权限

## 后续优化方向

- [ ] 接入真实后端API
- [ ] 接入微信支付
- [ ] 接入物流查询API
- [ ] 实现图片上传功能
- [ ] 消息推送功能
- [ ] 更多营销活动
- [ ] 会员体系完善

## 许可证

MIT License
