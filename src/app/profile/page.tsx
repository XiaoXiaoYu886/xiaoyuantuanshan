'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/header';
import { BottomNav } from '@/components/bottom-nav';
import { OrderCard } from '@/components/order-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useApp } from '@/lib/store';
import { orders } from '@/lib/data';
import { cn } from '@/lib/utils';
import {
  ChevronRight, CreditCard, Ticket, Heart, Settings, HelpCircle,
  Star, Clock, TrendingUp, Award, Bell, LogOut
} from 'lucide-react';

export default function ProfilePage() {
  const router = useRouter();
  const { state } = useApp();
  const [activeTab, setActiveTab] = useState('all');

  const userOrders = orders.filter(o => o.userId === state.user.id);

  const filteredOrders = activeTab === 'all'
    ? userOrders
    : activeTab === 'pending'
    ? userOrders.filter(o => ['pending', 'paid', 'accepted', 'preparing', 'ready'].includes(o.status))
    : activeTab === 'completed'
    ? userOrders.filter(o => o.status === 'completed')
    : [];

  const menuItems = [
    { icon: CreditCard, label: '我的钱包', value: `¥${state.user.balance.toFixed(2)}`, color: 'text-green-500' },
    { icon: Ticket, label: '优惠券', value: '3张可用', color: 'text-orange-500' },
    { icon: Heart, label: '我的收藏', value: '12个', color: 'text-red-500' },
    { icon: Star, label: '我的评价', value: `${userOrders.filter(o => o.rating).length}条`, color: 'text-yellow-500' }
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header title="个人中心" showSearch={false} />

      {/* 用户信息卡片 */}
      <div className="mx-4 mt-4">
        <Card className="bg-gradient-to-r from-primary to-orange-400 border-0 overflow-hidden">
          <CardContent className="p-5">
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-white/30">
                {state.user.avatar ? (
                  <Image
                    src={state.user.avatar}
                    alt={state.user.name}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-white/20 flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">
                      {state.user.name.charAt(0)}
                    </span>
                  </div>
                )}
              </div>
              <div className="flex-1 text-white">
                <h2 className="text-xl font-bold">{state.user.name}</h2>
                <p className="text-white/80 text-sm mt-1">
                  学号: {state.user.studentId}
                </p>
              </div>
              <Button
                variant="secondary"
                size="sm"
                className="bg-white/20 hover:bg-white/30 text-white border-0"
              >
                编辑
              </Button>
            </div>

            {/* 积分 */}
            <div className="mt-4 pt-4 border-t border-white/20 flex items-center justify-between">
              <div className="flex items-center gap-2 text-white/90">
                <Award className="w-5 h-5" />
                <span>积分: {state.user.points}</span>
              </div>
              <div className="flex items-center gap-4 text-sm text-white/80">
                <span>光盘行动: 15次</span>
                <span>活跃天数: 28天</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 快捷功能 */}
      <div className="mx-4 mt-4">
        <div className="grid grid-cols-4 gap-3">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className="flex flex-col items-center p-3 bg-card rounded-xl border border-border card-hover"
            >
              <item.icon className={cn('w-5 h-5', item.color)} />
              <span className="text-xs text-muted-foreground mt-1.5">{item.label}</span>
              <span className={cn('text-xs font-medium mt-0.5', item.color)}>{item.value}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 订单入口 */}
      <div className="mx-4 mt-4">
        <Card>
          <CardContent className="p-0">
            <button className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary" />
                <span className="font-medium">我的订单</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">查看全部</span>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </div>
            </button>
          </CardContent>
        </Card>
      </div>

      {/* 订单列表 */}
      <div className="mx-4 mt-4">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full">
            <TabsTrigger value="all" className="flex-1">全部</TabsTrigger>
            <TabsTrigger value="pending" className="flex-1">待处理</TabsTrigger>
            <TabsTrigger value="completed" className="flex-1">已完成</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-4 space-y-3">
            {filteredOrders.length === 0 ? (
              <div className="text-center py-12">
                <Clock className="w-16 h-16 mx-auto text-muted-foreground/30" />
                <h3 className="mt-4 font-medium">暂无订单</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  快去下单吧，发现更多美食
                </p>
                <Button
                  className="mt-4 bg-primary hover:bg-primary/90"
                  onClick={() => router.push('/menu')}
                >
                  去下单
                </Button>
              </div>
            ) : (
              filteredOrders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* 设置列表 */}
      <div className="mx-4 mt-6">
        <Card>
          <CardContent className="p-0 divide-y divide-border">
            {[
              { icon: Bell, label: '消息通知', badge: '3' },
              { icon: HelpCircle, label: '帮助与反馈' },
              { icon: Settings, label: '设置' },
              { icon: LogOut, label: '退出登录', color: 'text-destructive' }
            ].map((item, index) => (
              <button
                key={index}
                className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <item.icon className={cn('w-5 h-5', item.color || 'text-muted-foreground')} />
                  <span className={item.color || ''}>{item.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  {item.badge && (
                    <Badge variant="destructive" className="text-[10px]">{item.badge}</Badge>
                  )}
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </div>
              </button>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* 底部信息 */}
      <div className="mx-4 mt-8 mb-4 text-center">
        <p className="text-xs text-muted-foreground">校园团膳 v1.0.0</p>
        <p className="text-xs text-muted-foreground/50 mt-1">智慧餐饮，品质生活</p>
      </div>

      <BottomNav />
    </div>
  );
}
