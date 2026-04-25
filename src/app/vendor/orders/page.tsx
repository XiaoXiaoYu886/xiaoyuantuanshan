'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { orders } from '@/lib/data';
import { cn } from '@/lib/utils';
import {
  CheckCircle,
  XCircle,
  Clock,
  ChefHat,
  Bell,
  Printer,
  Phone
} from 'lucide-react';

type StatusConfig = {
  label: string;
  color: string;
  textColor: string;
  bgColor: string;
};

function getStatusConfig(status: string): StatusConfig {
  switch (status) {
    case 'pending':
      return { label: '待支付', color: 'bg-yellow-500', textColor: 'text-yellow-600', bgColor: 'bg-yellow-50' };
    case 'paid':
      return { label: '待接单', color: 'bg-orange-500', textColor: 'text-orange-600', bgColor: 'bg-orange-50' };
    case 'accepted':
      return { label: '已接单', color: 'bg-blue-500', textColor: 'text-blue-600', bgColor: 'bg-blue-50' };
    case 'preparing':
      return { label: '制作中', color: 'bg-yellow-500', textColor: 'text-yellow-600', bgColor: 'bg-yellow-50' };
    case 'ready':
      return { label: '待取餐', color: 'bg-green-500', textColor: 'text-green-600', bgColor: 'bg-green-50' };
    case 'completed':
      return { label: '已完成', color: 'bg-gray-500', textColor: 'text-gray-600', bgColor: 'bg-gray-50' };
    case 'cancelled':
      return { label: '已取消', color: 'bg-red-500', textColor: 'text-red-600', bgColor: 'bg-red-50' };
    default:
      return { label: status, color: 'bg-gray-500', textColor: 'text-gray-600', bgColor: 'bg-gray-50' };
  }
}

export default function VendorOrdersPage() {
  const [vendorOrders] = useState(() =>
    orders.filter(o => o.canteenId === 'canteen-1')
  );

  const groupedOrders = {
    pending: vendorOrders.filter(o => o.status === 'paid'),
    preparing: vendorOrders.filter(o => ['accepted', 'preparing'].includes(o.status)),
    ready: vendorOrders.filter(o => o.status === 'ready'),
    history: vendorOrders.filter(o => ['completed', 'cancelled', 'pending'].includes(o.status))
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">订单管理</h1>
        <p className="text-muted-foreground mt-1">
          共 {vendorOrders.length} 个订单，今日收入 ¥{vendorOrders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.actualAmount, 0).toFixed(2)}
        </p>
      </div>

      {/* 统计概览 */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: '待接单', count: groupedOrders.pending.length, color: 'text-orange-500', bg: 'bg-orange-50' },
          { label: '制作中', count: groupedOrders.preparing.length, color: 'text-yellow-500', bg: 'bg-yellow-50' },
          { label: '待取餐', count: groupedOrders.ready.length, color: 'text-green-500', bg: 'bg-green-50' },
          { label: '已完成', count: groupedOrders.history.length, color: 'text-blue-500', bg: 'bg-blue-50' }
        ].map((item, index) => (
          <Card key={index} className="bg-gradient-to-br from-white to-gray-50">
            <CardContent className="p-3 text-center">
              <p className={cn('text-2xl font-bold', item.color)}>{item.count}</p>
              <p className="text-xs text-muted-foreground mt-1">{item.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 订单列表 */}
      <Tabs defaultValue="pending" className="w-full">
        <TabsList className="w-full grid grid-cols-4">
          <TabsTrigger value="pending" className="relative">
            待接单
            {groupedOrders.pending.length > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 text-white text-[10px] rounded-full flex items-center justify-center">
                {groupedOrders.pending.length}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="preparing">制作中</TabsTrigger>
          <TabsTrigger value="ready">待取餐</TabsTrigger>
          <TabsTrigger value="history">历史</TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="mt-4 space-y-3">
          {groupedOrders.pending.length === 0 ? (
            <EmptyState message="暂无待接单订单" />
          ) : (
            groupedOrders.pending.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                statusConfig={getStatusConfig(order.status)}
                showActions
              />
            ))
          )}
        </TabsContent>

        <TabsContent value="preparing" className="mt-4 space-y-3">
          {groupedOrders.preparing.length === 0 ? (
            <EmptyState message="暂无制作中订单" />
          ) : (
            groupedOrders.preparing.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                statusConfig={getStatusConfig(order.status)}
                showActions
              />
            ))
          )}
        </TabsContent>

        <TabsContent value="ready" className="mt-4 space-y-3">
          {groupedOrders.ready.length === 0 ? (
            <EmptyState message="暂无待取餐订单" />
          ) : (
            groupedOrders.ready.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                statusConfig={getStatusConfig(order.status)}
                showActions
              />
            ))
          )}
        </TabsContent>

        <TabsContent value="history" className="mt-4 space-y-3">
          {groupedOrders.history.length === 0 ? (
            <EmptyState message="暂无历史订单" />
          ) : (
            groupedOrders.history.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                statusConfig={getStatusConfig(order.status)}
                showActions={false}
              />
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function OrderCard({
  order,
  statusConfig,
  showActions
}: {
  order: typeof orders[0];
  statusConfig: StatusConfig;
  showActions: boolean;
}) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
              <span className="text-xl font-bold font-number text-primary">
                {order.pickupCode}
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <Badge className={cn('text-[10px]', statusConfig.bgColor, statusConfig.textColor)}>
                  <span className={cn('w-1.5 h-1.5 rounded-full mr-1', statusConfig.color)} />
                  {statusConfig.label}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {order.diningMode === 'takeout' ? '外带' : '堂食'}
                </span>
              </div>
              <div className="mt-2 space-y-1">
                {order.items.map((item, index) => (
                  <p key={index} className="text-sm">
                    {item.dishName} x{item.quantity}
                    {item.isSmallPortion && <span className="text-xs text-muted-foreground ml-1">(小份)</span>}
                  </p>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {order.createdAt}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-primary">
              ¥{order.actualAmount.toFixed(2)}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              共 {order.items.reduce((sum, i) => sum + i.quantity, 0)} 件
            </p>
          </div>
        </div>

        {showActions && (
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                {order.status === 'paid' && (
                  <>
                    <Button variant="outline" size="sm">
                      <XCircle className="w-4 h-4 mr-1" />
                      拒单
                    </Button>
                    <Button size="sm" className="bg-primary hover:bg-primary/90">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      接单
                    </Button>
                  </>
                )}
                {order.status === 'accepted' && (
                  <Button size="sm" className="bg-yellow-500 hover:bg-yellow-600">
                    <ChefHat className="w-4 h-4 mr-1" />
                    开始制作
                  </Button>
                )}
                {order.status === 'preparing' && (
                  <Button size="sm" className="bg-green-500 hover:bg-green-600">
                    <Bell className="w-4 h-4 mr-1" />
                    制作完成
                  </Button>
                )}
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Printer className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <Phone className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="text-center py-12">
      <Clock className="w-16 h-16 mx-auto text-muted-foreground/30" />
      <p className="mt-4 text-muted-foreground">{message}</p>
    </div>
  );
}
