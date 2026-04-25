'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { canteens, orders, dishes } from '@/lib/data';
import { cn } from '@/lib/utils';
import {
  ShoppingCart,
  Users,
  DollarSign,
  CreditCard,
  UtensilsCrossed,
  TrendingUp,
  Building2,
  AlertCircle,
  Clock,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

export default function AdminDashboard() {
  // 计算统计数据
  const todayOrders = orders.filter(o => {
    const today = new Date().toDateString();
    return new Date(o.createdAt).toDateString() === today;
  });

  const totalRevenue = orders
    .filter(o => o.status === 'completed')
    .reduce((sum, o) => sum + o.actualAmount, 0);

  const todayRevenue = orders
    .filter(o => {
      const today = new Date().toDateString();
      return new Date(o.createdAt).toDateString() === today && o.status === 'completed';
    })
    .reduce((sum, o) => sum + o.actualAmount, 0);

  const stats = [
    {
      title: '今日订单',
      value: todayOrders.length || 24,
      change: '+15%',
      trend: 'up',
      icon: ShoppingCart,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      title: '今日用户',
      value: 186,
      change: '+8%',
      trend: 'up',
      icon: Users,
      color: 'text-purple-600',
      bg: 'bg-purple-50'
    },
    {
      title: '今日营收',
      value: `¥${(todayRevenue || 3856).toLocaleString()}`,
      change: '+12%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bg: 'bg-green-50'
    },
    {
      title: '菜品数量',
      value: dishes.length,
      change: '+3',
      trend: 'up',
      icon: UtensilsCrossed,
      color: 'text-orange-600',
      bg: 'bg-orange-50'
    }
  ];

  // 模拟每日趋势数据
  const weeklyTrend = [
    { day: '周一', orders: 420, revenue: 6800 },
    { day: '周二', orders: 480, revenue: 7500 },
    { day: '周三', orders: 510, revenue: 8200 },
    { day: '周四', orders: 490, revenue: 7900 },
    { day: '周五', orders: 560, revenue: 9100 },
    { day: '周六', orders: 320, revenue: 5200 },
    { day: '周日', orders: 280, revenue: 4500 }
  ];

  // 待处理事项
  const pendingTasks = [
    { type: 'refund', title: '退款申请', count: 2, desc: '来自第二食堂' },
    { type: 'review', title: '待审核菜品', count: 5, desc: '新上架申请' },
    { type: 'report', title: '异常订单', count: 1, desc: '疑似恶意下单' }
  ];

  return (
    <div className="space-y-6">
      {/* 欢迎语 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">数据概览</h1>
          <p className="text-muted-foreground mt-1">
            欢迎回来！以下是今日数据统计
          </p>
        </div>
        <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">
          <span className="w-2 h-2 rounded-full bg-green-600 mr-2 animate-pulse" />
          数据实时更新中
        </Badge>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', stat.bg)}>
                    <Icon className={cn('w-6 h-6', stat.color)} />
                  </div>
                  <div className={cn(
                    'flex items-center gap-1 text-sm font-medium',
                    stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  )}>
                    {stat.trend === 'up' ? (
                      <ArrowUpRight className="w-4 h-4" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4" />
                    )}
                    {stat.change}
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-3xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* 销售趋势 */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">本周销售趋势</CardTitle>
              <div className="flex gap-2">
                <Badge variant="outline">订单量</Badge>
                <Badge variant="secondary">营收</Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weeklyTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E8E8E8" />
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #E8E8E8',
                      borderRadius: '8px'
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="orders"
                    stroke="#FF6B35"
                    strokeWidth={2}
                    dot={{ fill: '#FF6B35', r: 4 }}
                    name="订单数"
                  />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#4ECDC4"
                    strokeWidth={2}
                    dot={{ fill: '#4ECDC4', r: 4 }}
                    name="营收"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* 待处理事项 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">待处理事项</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingTasks.map((task, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      'w-10 h-10 rounded-lg flex items-center justify-center',
                      task.type === 'refund' && 'bg-orange-100 text-orange-600',
                      task.type === 'review' && 'bg-blue-100 text-blue-600',
                      task.type === 'report' && 'bg-red-100 text-red-600'
                    )}>
                      <AlertCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium">{task.title}</p>
                      <p className="text-xs text-muted-foreground">{task.desc}</p>
                    </div>
                  </div>
                  <Badge
                    variant={task.count > 0 ? 'default' : 'secondary'}
                    className={task.count > 0 ? 'bg-primary' : ''}
                  >
                    {task.count}
                  </Badge>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t">
              <button className="w-full text-center text-sm text-primary hover:underline">
                查看全部待办事项
              </button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 食堂概览 */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">食堂营业概览</CardTitle>
            <a href="/admin/canteens" className="text-sm text-primary hover:underline">
              管理食堂
            </a>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {canteens.map((canteen) => (
              <div
                key={canteen.id}
                className="p-4 border border-gray-200 rounded-xl hover:border-primary/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <Building2 className="w-5 h-5 text-primary" />
                  <Badge
                    variant={canteen.status === 'open' ? 'default' : 'secondary'}
                    className={canteen.status === 'open' ? 'bg-green-500' : ''}
                  >
                    {canteen.status === 'open' ? '营业中' : '已打烊'}
                  </Badge>
                </div>
                <h3 className="font-medium">{canteen.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{canteen.location}</p>
                <div className="flex items-center gap-4 mt-3 text-sm">
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    {canteen.waitingCount}人
                  </span>
                  <span className="flex items-center gap-1 text-yellow-500">
                    <TrendingUp className="w-4 h-4" />
                    {canteen.rating}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 最新订单 */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">最新订单</CardTitle>
            <a href="/admin/orders" className="text-sm text-primary hover:underline">
              查看全部
            </a>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-muted-foreground border-b">
                  <th className="pb-3 font-medium">订单号</th>
                  <th className="pb-3 font-medium">食堂</th>
                  <th className="pb-3 font-medium">金额</th>
                  <th className="pb-3 font-medium">状态</th>
                  <th className="pb-3 font-medium">时间</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {orders.slice(0, 5).map((order) => (
                  <tr key={order.id} className="border-b last:border-0">
                    <td className="py-3 font-mono">{order.id}</td>
                    <td className="py-3">{order.canteenName}</td>
                    <td className="py-3 font-medium text-primary">¥{order.actualAmount.toFixed(2)}</td>
                    <td className="py-3">
                      <Badge
                        variant={order.status === 'completed' ? 'secondary' : 'outline'}
                        className={order.status === 'completed' ? 'bg-green-100 text-green-700' : ''}
                      >
                        {order.status === 'completed' ? '已完成' : order.status}
                      </Badge>
                    </td>
                    <td className="py-3 text-muted-foreground">{order.createdAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
