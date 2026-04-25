'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { dishes } from '@/lib/data';
import { cn } from '@/lib/utils';
import {
  TrendingUp,
  DollarSign,
  ShoppingCart,
  Users,
  Flame,
  Star,
  Calendar
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function VendorStatsPage() {
  const canteenDishes = dishes.filter(d => d.canteenId === 'canteen-1');
  
  // 模拟数据
  const weeklyData = [
    { day: '周一', orders: 120, revenue: 1860 },
    { day: '周二', orders: 135, revenue: 2100 },
    { day: '周三', orders: 142, revenue: 2280 },
    { day: '周四', orders: 138, revenue: 2150 },
    { day: '周五', orders: 156, revenue: 2458 },
    { day: '周六', orders: 98, revenue: 1520 },
    { day: '周日', orders: 85, revenue: 1350 }
  ];

  const mealTypeData = [
    { name: '早餐', value: 15, color: '#FFE66D' },
    { name: '午餐', value: 45, color: '#FF6B35' },
    { name: '晚餐', value: 35, color: '#4ECDC4' },
    { name: '夜宵', value: 5, color: '#9B59B6' }
  ];

  const topDishes = [...canteenDishes]
    .sort((a, b) => b.salesCount - a.salesCount)
    .slice(0, 5);

  const stats = [
    {
      title: '今日订单',
      value: '156',
      change: '+12%',
      trend: 'up',
      icon: ShoppingCart,
      color: 'text-blue-500',
      bg: 'bg-blue-500/10'
    },
    {
      title: '今日营收',
      value: '¥2,458',
      change: '+8%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-500',
      bg: 'bg-green-500/10'
    },
    {
      title: '今日用户',
      value: '128',
      change: '+5%',
      trend: 'up',
      icon: Users,
      color: 'text-purple-500',
      bg: 'bg-purple-500/10'
    },
    {
      title: '客单价',
      value: '¥19.2',
      change: '-2%',
      trend: 'down',
      icon: TrendingUp,
      color: 'text-orange-500',
      bg: 'bg-orange-500/10'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">数据统计</h1>
        <p className="text-muted-foreground mt-1">数据更新时间：{new Date().toLocaleString()}</p>
      </div>

      {/* 概览统计 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', stat.bg)}>
                    <Icon className={cn('w-5 h-5', stat.color)} />
                  </div>
                  <Badge variant={stat.trend === 'up' ? 'default' : 'secondary'} className={stat.trend === 'up' ? 'bg-green-500' : 'bg-orange-500'}>
                    {stat.change}
                  </Badge>
                </div>
                <div className="mt-3">
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* 销售趋势 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">本周销售趋势</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData}>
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
                  <Bar dataKey="orders" fill="#FF6B35" name="订单数" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="revenue" fill="#4ECDC4" name="营收" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* 餐段分布 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">餐段订单分布</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-8">
              <div className="h-[200px] w-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={mealTypeData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {mealTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex-1 space-y-3">
                {mealTypeData.map((item) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm">{item.name}</span>
                    </div>
                    <span className="font-medium">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 热门菜品 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">热门菜品 TOP5</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topDishes.map((dish, index) => (
              <div key={dish.id} className="flex items-center gap-4">
                <div className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-white font-bold',
                  index === 0 && 'bg-yellow-500',
                  index === 1 && 'bg-gray-400',
                  index === 2 && 'bg-orange-400',
                  index > 2 && 'bg-gray-200 text-gray-600'
                )}>
                  {index + 1}
                </div>
                <div className="w-12 h-12 rounded-lg overflow-hidden relative flex-shrink-0">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{dish.name}</p>
                  <p className="text-sm text-muted-foreground">
                    销量 {dish.salesCount} | 评分 {dish.rating}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-primary">¥{dish.price.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 时段分析 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">今日时段分析</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { time: '06:30-08:30', label: '早餐', orders: 45, revenue: 680 },
              { time: '11:00-13:00', label: '午餐', orders: 156, revenue: 2458 },
              { time: '17:00-19:30', label: '晚餐', orders: 120, revenue: 1890 },
              { time: '20:00-22:00', label: '夜宵', orders: 15, revenue: 280 }
            ].map((item, index) => (
              <div key={index} className="p-4 bg-muted/50 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span className="text-sm text-muted-foreground">{item.time}</span>
                </div>
                <p className="text-lg font-bold">{item.label}</p>
                <div className="flex items-center justify-between mt-2 text-sm">
                  <span className="text-muted-foreground">{item.orders} 单</span>
                  <span className="font-medium text-primary">¥{item.revenue}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
