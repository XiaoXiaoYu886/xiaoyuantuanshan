# 校园团膳系统 - 项目规范文档

## 1. 概念与愿景

**校园智膳** 是一款面向高校/中学的团膳预订与管理系统，以"科技赋能餐饮，体验升级服务"为核心理念。系统打造了一个简洁高效的多端协同平台，让学生订餐更便捷、食堂运营更智能、管理更透明。整体采用现代化的卡片式设计语言，以暖色调为主，营造温馨、活力的校园餐饮氛围。

## 2. 设计语言

### 2.1 美学方向
- **风格**: 现代卡片式设计，扁平化与微立体结合
- **氛围**: 温馨活力、专业可靠、年轻化
- **参考**: 美团外卖 + 校园信息化系统的融合

### 2.2 色彩系统
```
Primary:     #FF6B35 (活力橙 - 食欲激发)
Secondary:   #4ECDC4 (清新青 - 健康活力)
Accent:      #FFE66D (阳光黄 - 提醒强调)
Success:     #2ECC71 (成功绿)
Warning:     #F39C12 (警示黄)
Error:       #E74C3C (错误红)
Background:  #FAFAFA (浅灰白)
Surface:     #FFFFFF (卡片白)
Text:        #2C3E50 (深灰蓝)
TextMuted:   #7F8C8D (次要文字)
Border:      #E8E8E8 (边框灰)
```

### 2.3 字体
- **主字体**: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif
- **数字字体**: "DIN Alternate", "Roboto", monospace
- **字号规范**: 12px/14px/16px/18px/24px/32px/48px

### 2.4 间距系统
- 基础单位: 4px
- 间距规范: 4/8/12/16/24/32/48/64px
- 卡片圆角: 12px
- 按钮圆角: 8px
- 输入框圆角: 8px

### 2.5 动效规范
- **过渡时长**: 200ms (快速) / 300ms (标准) / 500ms (强调)
- **缓动函数**: cubic-bezier(0.4, 0, 0.2, 1)
- **悬停效果**: scale(1.02) + shadow提升
- **加载状态**: 骨架屏 + 脉冲动画
- **反馈动画**: 成功抖动、失败震动

### 2.6 视觉资产
- **图标库**: Lucide React (线性图标)
- **插图风格**: 扁平插画、圆角色彩
- **空状态**: 自定义插画 + 引导文案
- **食物图片**: 高饱和度、暖色调

## 3. 布局与结构

### 3.1 多端架构

#### 学生端 (H5 + 小程序适配)
```
┌─────────────────────────────────┐
│ Header: 校园团膳 | 日期选择 | 搜索 │
├─────────────────────────────────┤
│ Banner: 今日推荐/活动公告        │
├─────────────────────────────────┤
│ 快捷入口: 早/中/晚/夜宵分类      │
├─────────────────────────────────┤
│ 食堂列表: 卡片式展示             │
│  ├─ 食堂名称、营业状态           │
│  ├─ 热门菜品展示                │
│  └─ 实时排队人数                │
├─────────────────────────────────┤
│ 菜品列表: 网格/列表切换          │
│  ├─ 菜品图片、名称、价格          │
│  ├─ 营养标签、评分               │
│  └─ 加入购物车按钮               │
├─────────────────────────────────┤
│ 底部导航: 首页/订单/我的         │
└─────────────────────────────────┘
```

#### 食堂端 (商家后台)
```
┌──────────┬────────────────────────┐
│ 侧边栏   │ 主内容区               │
│ ├─ 首页  │ ┌────────────────────┐ │
│ ├─ 订单  │ │ 数据概览卡片        │ │
│ ├─ 菜品  │ ├────────────────────┤ │
│ ├─ 评价  │ │ 待处理订单列表      │ │
│ ├─ 统计  │ ├────────────────────┤ │
│ └─ 设置  │ │ 今日销售数据        │ │
│          │ └────────────────────┘ │
└──────────┴────────────────────────┘
```

#### 管理端 (Web后台)
```
┌──────────────────────────────────────┐
│ 顶部导航: 校园团膳管理系统 | 通知 | 退出│
├────────┬─────────────────────────────┤
│ 侧边栏 │ 内容区                      │
│ ├─ 首页 │ ┌─────────────────────────┐│
│ ├─ 食堂 │ │ 数据统计大屏            ││
│ ├─ 菜品 │ ├─────────────────────────┤│
│ ├─ 订单 │ │ 待审批事项              ││
│ ├─ 用户 │ ├─────────────────────────┤│
│ ├─ 财务 │ │ 实时数据监控            ││
│ └─ 系统 │ └─────────────────────────┘│
└────────┴─────────────────────────────┘
```

### 3.2 响应式策略
- **移动端 (< 768px)**: 单列布局、底部导航
- **平板端 (768px - 1024px)**: 双栏布局、侧边折叠
- **桌面端 (> 1024px)**: 多栏布局、完整侧边栏

### 3.3 页面结构
1. **首页/仪表盘**: 数据卡片 + 快捷操作 + 实时数据
2. **列表页**: 搜索/筛选 + 卡片网格 + 分页
3. **详情页**: 信息展示 + 操作按钮
4. **表单页**: 分组表单 + 实时校验
5. **成功/失败页**: 状态展示 + 后续操作

## 4. 功能与交互

### 4.1 学生端核心功能

#### 4.1.1 菜单浏览
- **功能描述**: 查看当日/次日/本周菜单，支持按食堂、餐别、分类筛选
- **交互流程**:
  1. 用户进入首页，自动定位当前可订餐食堂
  2. 选择日期和餐别（早/中/晚/夜宵）
  3. 浏览菜品卡片，支持网格/列表视图切换
  4. 点击菜品查看详情弹窗
- **状态处理**:
  - 加载中: 骨架屏展示
  - 空数据: "暂无菜品" + 引导文案
  - 网络错误: 重试按钮

#### 4.1.2 在线订餐
- **功能描述**: 将菜品加入购物车，提交订单并支付
- **交互流程**:
  1. 选择菜品规格（份数、口味）
  2. 点击"加入购物车"，数量+1动画
  3. 购物车图标显示数量气泡
  4. 点击购物车进入结算页
  5. 选择取餐方式和时间
  6. 确认订单并选择支付方式
  7. 支付成功后跳转订单页
- **校验规则**:
  - 起送价: 单笔订单满15元
  - 库存: 实时检查，超售提示
  - 时间: 取餐时间需在营业时间内

#### 4.1.3 订单管理
- **功能描述**: 查看订单列表、订单详情、取消订单
- **订单状态**: 待支付/待接单/制作中/待取餐/已完成/已取消
- **交互细节**:
  - 订单卡片显示: 食堂名称、菜品缩略、金额、时间
  - 待取餐订单: 显示取餐码、倒计时
  - 支持订单催单、评价、申请退款

#### 4.1.4 个人中心
- **功能描述**: 账户信息、订单记录、优惠券、设置
- **功能模块**:
  - 账户余额 + 充值入口
  - 订单历史（筛选：全部/待评价/退款）
  - 我的优惠券
  - 忌口设置
  - 意见反馈

### 4.2 食堂端核心功能

#### 4.2.1 订单处理
- **功能描述**: 接收订单、接单/拒单、制作进度管理
- **交互流程**:
  1. 新订单语音/震动提醒
  2. 订单列表按时间排序
  3. 点击接单 → 进入制作队列
  4. 制作完成 → 点击完成 → 通知学生取餐
- **状态管理**:
  - 待接单 (红色标记)
  - 制作中 (黄色标记)
  - 待取餐 (绿色标记)
  - 已完成 (灰色)

#### 4.2.2 菜品管理
- **功能描述**: 菜单上架/下架、价格调整、库存管理
- **交互细节**:
  - 批量选择菜品进行操作
  - 滑块快速调整价格
  - 一键售罄/恢复
  - 菜品拖拽排序

#### 4.2.3 数据统计
- **功能描述**: 销售数据、订单量、收入分析
- **数据维度**:
  - 今日/本周/本月数据
  - 各餐别销售占比
  - 菜品销量排行
  - 收入趋势图

### 4.3 管理端核心功能

#### 4.3.1 数据大屏
- **功能描述**: 实时数据监控、数据可视化
- **展示内容**:
  - 今日订单总量、交易额
  - 各食堂订单分布
  - 实时就餐人数
  - 热门菜品 TOP10

#### 4.3.2 食堂管理
- **功能描述**: 食堂信息维护、资质管理
- **功能模块**:
  - 食堂增删改查
  - 营业时间设置
  - 资质证书上传
  - 卫生评级管理

#### 4.3.3 菜品监管
- **功能描述**: 菜品审核、价格监管
- **功能模块**:
  - 新菜品审核
  - 价格异常预警
  - 食材溯源查询
  - 食品安全公示

#### 4.3.4 财务管理
- **功能描述**: 对账结算、退款审核
- **功能模块**:
  - 营收统计报表
  - 食堂对账单
  - 退款申请审批
  - 优惠券核销统计

### 4.4 特殊功能

#### 4.4.1 节约粮食模块
- **功能描述**: 小份菜选项、光盘行动
- **交互细节**:
  - 菜品卡片显示"小份"标签
  - 小份价格 = 原价 * 0.6
  - 光盘打卡积分奖励

#### 4.4.2 营养标签
- **功能描述**: 展示菜品营养成分
- **展示内容**:
  - 热量 (kcal)
  - 蛋白质/碳水/脂肪
  - 过敏原提示
  - 适用人群标签

#### 4.4.3 个性化推荐
- **功能描述**: 根据历史订单推荐菜品
- **算法维度**:
  - 口味偏好
  - 消费习惯
  - 营养均衡
  - 节日时令

## 5. 组件清单

### 5.1 通用组件

#### Button
- **变体**: primary/secondary/outline/ghost/danger
- **尺寸**: sm/md/lg
- **状态**: default/hover/active/disabled/loading

#### Card
- **类型**: 菜品卡片、订单卡片、食堂卡片
- **状态**: default/hover/selected

#### Input
- **类型**: text/password/search/number
- **状态**: default/focus/error/disabled

#### Select
- **类型**: 单选/多选
- **状态**: default/open/selected

#### Badge
- **类型**: 状态标签、分类标签
- **颜色**: primary/secondary/success/warning/error

#### Modal/Dialog
- **类型**: 确认框、详情弹窗、表单弹窗
- **动画**: 缩放淡入

#### Toast/Sonner
- **类型**: success/error/warning/info
- **位置**: 顶部居中
- **时长**: 3秒自动消失

### 5.2 业务组件

#### MenuCard (菜单卡片)
- 展示: 菜品图片、名称、价格、评分
- 操作: 加入购物车、查看详情

#### OrderCard (订单卡片)
- 展示: 订单号、菜品列表、金额、时间、状态
- 操作: 取消、催单、评价

#### CanteenCard (食堂卡片)
- 展示: 食堂名称、营业状态、排队人数、热门菜品

#### ShoppingCart (购物车)
- 展示: 菜品列表、数量、金额
- 操作: 修改数量、删除、清空

#### DateSelector (日期选择器)
- 展示: 日历视图、快捷日期

#### TimeSlotPicker (时段选择器)
- 展示: 可选时段、已选时段
- 校验: 营业时间、取餐截止

## 6. 技术方案

### 6.1 技术栈
- **框架**: Next.js 16 (App Router)
- **UI**: shadcn/ui + Tailwind CSS 4
- **状态管理**: React Context + useReducer
- **数据获取**: API Routes + Server Actions
- **图表**: Recharts
- **图标**: Lucide React

### 6.2 数据模型

```typescript
// 食堂
interface Canteen {
  id: string;
  name: string;
  location: string;
  businessHours: {
    breakfast: { start: string; end: string };
    lunch: { start: string; end: string };
    dinner: { start: string; end: string };
    night: { start: string; end: string };
  };
  status: 'open' | 'closed' | 'maintenance';
  rating: number;
  image: string;
}

// 菜品
interface Dish {
  id: string;
  canteenId: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  nutrition: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  tags: string[];
  stock: number;
  status: 'available' | 'soldout' | 'offline';
}

// 订单
interface Order {
  id: string;
  userId: string;
  canteenId: string;
  items: OrderItem[];
  totalAmount: number;
  discountAmount: number;
  actualAmount: number;
  status: 'pending' | 'paid' | 'accepted' | 'preparing' | 'ready' | 'completed' | 'cancelled';
  diningMode: 'dine-in' | 'takeout';
  pickupTime: string;
  pickupCode: string;
  createdAt: string;
  paidAt?: string;
  completedAt?: string;
}

// 用户
interface User {
  id: string;
  name: string;
  studentId: string;
  phone: string;
  avatar?: string;
  dietaryRestrictions: string[];
  balance: number;
}
```

### 6.3 API 设计

#### 学生端 API
```
GET    /api/dishes              - 获取菜单列表
GET    /api/dishes/:id          - 获取菜品详情
GET    /api/canteens            - 获取食堂列表
GET    /api/canteens/:id        - 获取食堂详情
POST   /api/orders              - 创建订单
GET    /api/orders              - 获取订单列表
GET    /api/orders/:id          - 获取订单详情
PUT    /api/orders/:id/cancel   - 取消订单
POST   /api/orders/:id/rate     - 评价订单
GET    /api/user/profile        - 获取用户信息
PUT    /api/user/profile        - 更新用户信息
POST   /api/user/topup          - 账户充值
```

#### 食堂端 API
```
GET    /api/vendor/orders        - 获取订单列表
PUT    /api/vendor/orders/:id   - 更新订单状态
GET    /api/vendor/dishes       - 获取菜品列表
POST   /api/vendor/dishes       - 添加菜品
PUT    /api/vendor/dishes/:id   - 更新菜品
DELETE /api/vendor/dishes/:id   - 删除菜品
GET    /api/vendor/stats        - 获取统计数据
```

#### 管理端 API
```
GET    /api/admin/dashboard     - 获取仪表盘数据
GET    /api/admin/canteens      - 获取食堂列表
POST   /api/admin/canteens      - 添加食堂
PUT    /api/admin/canteens/:id  - 更新食堂
DELETE /api/admin/canteens/:id  - 删除食堂
GET    /api/admin/users         - 获取用户列表
GET    /api/admin/finance       - 获取财务数据
POST   /api/admin/refunds/:id   - 审批退款
```

### 6.4 路由结构

```
/                           - 首页（学生端）
/menu                       - 菜单浏览
/canteen/:id                - 食堂详情
/order/:id                  - 订单详情
/profile                    - 个人中心
/cart                       - 购物车结算

/vendor                     - 食堂端首页
/vendor/orders              - 订单管理
/vendor/dishes              - 菜品管理
/vendor/stats               - 数据统计

/admin                       - 管理端首页
/admin/canteens             - 食堂管理
/admin/dishes              - 菜品监管
/admin/orders              - 订单管理
/admin/users               - 用户管理
/admin/finance             - 财务管理
```

## 7. 实现计划

### 第一阶段：基础框架
1. ✅ 项目初始化
2. 设计系统配置 (Tailwind + CSS Variables)
3. 通用组件开发
4. 布局组件开发

### 第二阶段：学生端核心
1. 首页开发
2. 菜单浏览页
3. 购物车功能
4. 订单流程
5. 个人中心

### 第三阶段：食堂端
1. 订单管理页
2. 菜品管理页
3. 数据统计页

### 第四阶段：管理端
1. 仪表盘
2. 食堂管理
3. 财务管理

### 第五阶段：完善优化
1. 动画交互优化
2. 响应式适配
3. 性能优化
4. 测试验收

## 8. 质量标准

### 8.1 性能指标
- 首屏加载 < 1.5s
- 交互响应 < 100ms
- 动画帧率 60fps
- Lighthouse 性能分 > 90

### 8.2 可访问性
- 语义化 HTML
- ARIA 标签支持
- 键盘导航支持
- 颜色对比度符合 WCAG AA

### 8.3 浏览器兼容
- Chrome 90+
- Safari 14+
- Firefox 88+
- Edge 90+
