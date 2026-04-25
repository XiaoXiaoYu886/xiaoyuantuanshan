'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import {
  Clock,
  CheckCircle,
  ChefHat,
  Bell,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { orders } from '@/lib/data';

export default function VendorDashboard() {
  const [vendorOrders] = useState(() =>
    orders.filter(o => o.canteenId === 'canteen-1').slice(0, 5)
  );

  const stats = [
    {
      title: '今日订单',
      value: '156',
      change: '+12%',
      trend: 'up',
      icon: Clock,
      color: 'text-blue-500',
      bg: 'bg-blue-500/10'
    },
    {
      title: '待接单',
      value: '8',
      change: '-3',
      trend: 'down',
      icon: Bell,
      color: 'text-orange-500',
      bg: 'bg-orange-500/10'
    },
    {
      title: '制作中',
      value: '12',
      change: '+5',
      trend: 'up',
      icon: ChefHat,
      color: 'text-yellow-500',
      bg: 'bg-yellow-500/10'
    },
    {
      title: '今日营收',
      value: '¥2,458',
      change: '+8%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-green-500',
      bg: 'bg-green-500/10'
    }
  ];

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'paid':
      case 'accepted':
        return { label: '待接单', color: 'bg-orange-500', textColor: 'text-orange-600', bgColor: 'bg-orange-50' };
      case 'preparing':
        return { label: '制作中', color: 'bg-yellow-500', textColor: 'text-yellow-600', bgColor: 'bg-yellow-50' };
      case 'ready':
        return { label: '待取餐', color: 'bg-green-500', textColor: 'text-green-600', bgColor: 'bg-green-50' };
      default:
        return { label: status, color: 'bg-gray-500', textColor: 'text-gray-600', bgColor: 'bg-gray-50' };
    }
  };

  return (
    <div className="space-y-6">
      {/* 欢迎语 */}
      <div>
        <h1 className="text-2xl font-bold">工作台</h1>
        <p className="text-muted-foreground mt-1">您好！当前有 {stats[1].value} 个订单待处理</p>
      </div>

      {/* 统计卡片 */}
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
                  <div className={cn(
                    'flex items-center gap-0.5 text-xs font-medium',
                    stat.trend === 'up' ? 'text-green-600' : 'text-orange-600'
                  )}>
                    {stat.trend === 'up' ? (
                      <ArrowUpRight className="w-3 h-3" />
                    ) : (
                      <ArrowDownRight className="w-3 h-3" />
                    )}
                    {stat.change}
                  </div>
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

      {/* 待处理订单 */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">待处理订单</CardTitle>
          <Button variant="outline" size="sm" asChild>
            <a href="/vendor/orders">查看全部</a>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {vendorOrders.filter(o => ['paid', 'accepted', 'preparing', 'ready'].includes(o.status)).length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <CheckCircle className="w-12 h-12 mx-auto opacity-30" />
                <p className="mt-2">暂无待处理订单</p>
              </div>
            ) : (
              vendorOrders
                .filter(o => ['paid', 'accepted', 'preparing', 'ready'].includes(o.status))
                .slice(0, 5)
                .map((order) => {
                  const statusConfig = getStatusConfig(order.status);
                  return (
                    <div
                      key={order.id}
                      className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <span className="text-xl font-bold font-number text-primary">
                            {order.pickupCode}
                          </span>
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">
                              {order.items.map(i => i.dishName).join(', ')}
                            </span>
                            <Badge className={cn('text-[10px]', statusConfig.bgColor, statusConfig.textColor)}>
                              <span className={cn('w-1.5 h-1.5 rounded-full mr-1', statusConfig.color)} />
                              {statusConfig.label}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            {order.diningMode === 'takeout' ? '外带' : '堂食'} · {order.pickupTime}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">¥{order.actualAmount.toFixed(2)}</p>
                        <p className="text-xs text-muted-foreground mt-1">{order.items.reduce((sum, i) => sum + i.quantity, 0)}件</p>
                      </div>
                    </div>
                  );
                })
            )}
          </div>
        </CardContent>
      </Card>

      {/* 快捷操作 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: '接单', action: '接单', icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-500/10' },
          { label: '打印小票', action: '打印', icon: Clock, color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { label: '一键售罄', action: '售罄', icon: Bell, color: 'text-orange-500', bg: 'bg-orange-500/10' },
          { label: '批量操作', action: '批量', icon: ChefHat, color: 'text-purple-500', bg: 'bg-purple-500/10' }
        ].map((item, index) => {
          const Icon = item.icon;
          return (
            <Button
              key={index}
              variant="outline"
              className="h-auto py-4 flex flex-col items-center gap-2"
            >
              <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', item.bg)}>
                <Icon className={cn('w-5 h-5', item.color)} />
              </div>
              <span className="text-sm font-medium">{item.label}</span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
