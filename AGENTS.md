# 校园团膳系统 - 开发规范文档

## 项目概览

校园团膳系统是一款面向高校/中学的团膳预订与管理系统，采用 Next.js 16 + React 19 + TypeScript + Tailwind CSS 4 + shadcn/ui 技术栈开发。

## 技术栈

- **框架**: Next.js 16 (App Router)
- **核心**: React 19
- **语言**: TypeScript 5
- **UI组件**: shadcn/ui (基于 Radix UI)
- **样式**: Tailwind CSS 4
- **图表**: Recharts
- **图标**: Lucide React
- **状态管理**: React Context + useReducer

## 目录结构

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx            # 学生端首页
│   ├── menu/               # 菜单浏览页
│   ├── cart/               # 购物车页
│   ├── profile/            # 个人中心
│   ├── canteen/[id]/       # 食堂详情页
│   ├── order/success/      # 订单成功页
│   ├── vendor/             # 食堂端
│   │   ├── page.tsx        # 工作台
│   │   ├── orders/         # 订单管理
│   │   ├── dishes/         # 菜品管理
│   │   └── stats/          # 数据统计
│   └── admin/              # 管理端
│       ├── page.tsx        # 仪表盘
│       ├── canteens/       # 食堂管理
│       ├── users/          # 用户管理
│       └── finance/        # 财务管理
├── components/             # 通用组件
├── lib/                    # 工具库
│   ├── types.ts           # 类型定义
│   ├── data.ts            # Mock数据
│   └── store.tsx          # 全局状态管理
└── app/layout.tsx         # 根布局
```

## 运行命令

```bash
pnpm install          # 安装依赖
pnpm dev              # 启动开发服务 (端口 5000)
pnpm build            # 构建生产版本
pnpm start            # 启动生产服务
pnpm lint             # 代码检查
pnpm ts-check         # TypeScript类型检查
```

## 核心功能

### 学生端 (/, /menu, /cart, /profile)
- 首页展示：食堂列表、热门菜品、推荐菜品
- 菜单浏览：分类筛选、搜索、排序
- 购物车：添加菜品、修改数量、结算
- 个人中心：订单管理、优惠券、设置

### 食堂端 (/vendor/*)
- 工作台：订单概览、待处理事项
- 订单管理：接单、制作进度、打印小票
- 菜品管理：上架/下架、价格调整、库存管理
- 数据统计：销售趋势、热门菜品、营收分析

### 管理端 (/admin/*)
- 仪表盘：数据概览、待办事项、食堂营业状态
- 食堂管理：增删改查、资质管理
- 用户管理：用户列表、状态管理
- 财务管理：营收统计、退款审批、对账单

## 设计规范

### 色彩系统
- Primary: #FF6B35 (活力橙)
- Secondary: #4ECDC4 (清新青)
- Success: #2ECC71
- Warning: #F39C12
- Error: #E74C3C

### 组件使用
- 使用 shadcn/ui 组件库
- 自定义组件放在 `src/components/` 目录
- 业务组件如 `DishCard`、`CanteenCard` 等

## 注意事项

1. 所有页面使用 `use client` 指令因为使用了 Context
2. 图片使用 Next.js Image 组件
3. 状态管理通过 `useApp` hook
4. Mock数据在 `src/lib/data.ts`
