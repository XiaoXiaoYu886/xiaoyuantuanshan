'use client';

import Link from 'next/link';
import { Clock, MapPin, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Order } from '@/lib/types';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

interface OrderCardProps {
  order: Order;
  showActions?: boolean;
  onCancel?: () => void;
  onRate?: () => void;
}

export function OrderCard({ order, showActions = true, onCancel, onRate }: OrderCardProps) {
  const getStatusConfig = () => {
    switch (order.status) {
      case 'pending':
        return { label: '待支付', color: 'bg-yellow-500', textColor: 'text-yellow-600', bgColor: 'bg-yellow-50' };
      case 'paid':
        return { label: '已支付', color: 'bg-blue-500', textColor: 'text-blue-600', bgColor: 'bg-blue-50' };
      case 'accepted':
        return { label: '已接单', color: 'bg-blue-500', textColor: 'text-blue-600', bgColor: 'bg-blue-50' };
      case 'preparing':
        return { label: '制作中', color: 'bg-orange-500', textColor: 'text-orange-600', bgColor: 'bg-orange-50' };
      case 'ready':
        return { label: '待取餐', color: 'bg-green-500', textColor: 'text-green-600', bgColor: 'bg-green-50' };
      case 'completed':
        return { label: '已完成', color: 'bg-gray-500', textColor: 'text-gray-600', bgColor: 'bg-gray-50' };
      case 'cancelled':
        return { label: '已取消', color: 'bg-red-500', textColor: 'text-red-600', bgColor: 'bg-red-50' };
    }
  };

  const statusConfig = getStatusConfig();

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-4">
        {/* 头部 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-medium">{order.canteenName}</span>
            <Badge className={cn('text-[10px]', statusConfig.bgColor, statusConfig.textColor)}>
              <span className={cn('w-1.5 h-1.5 rounded-full mr-1', statusConfig.color)} />
              {statusConfig.label}
            </Badge>
          </div>
          <Link href={`/order/${order.id}`}>
            <Button variant="ghost" size="sm" className="text-primary">
              查看详情
              <ChevronRight className="w-4 h-4 ml-0.5" />
            </Button>
          </Link>
        </div>

        {/* 取餐信息 */}
        {order.status !== 'cancelled' && order.status !== 'pending' && (
          <div className="mt-3 p-3 bg-muted/50 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">取餐码</p>
                <p className="text-2xl font-bold font-number text-primary tracking-wider">
                  {order.pickupCode}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">取餐时间</p>
                <p className="font-medium">{order.pickupTime}</p>
              </div>
            </div>
          </div>
        )}

        {/* 菜品列表 */}
        <div className="mt-3 space-y-2">
          {order.items.map((item, index) => (
            <div key={index} className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {item.dishName}
                {item.isSmallPortion && <span className="text-xs ml-1">(小份)</span>}
                <span className="ml-2">x{item.quantity}</span>
              </span>
              <span>¥{(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        {/* 底部 */}
        <div className="mt-4 pt-3 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              <Clock className="w-3.5 h-3.5 inline mr-1" />
              {order.createdAt}
            </div>
            <div className="flex items-center gap-3">
              {order.discountAmount > 0 && (
                <span className="text-sm text-green-600">
                  已优惠 ¥{order.discountAmount.toFixed(2)}
                </span>
              )}
              <div>
                <span className="text-sm text-muted-foreground">实付 </span>
                <span className="text-lg font-bold text-primary">
                  ¥{order.actualAmount.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* 操作按钮 */}
          {showActions && (
            <div className="mt-3 flex items-center justify-end gap-2">
              {order.status === 'pending' && (
                <>
                  <Button variant="outline" size="sm" onClick={onCancel}>
                    取消订单
                  </Button>
                  <Button size="sm" className="bg-primary hover:bg-primary/90">
                    去支付
                  </Button>
                </>
              )}
              
              {(order.status === 'preparing' || order.status === 'accepted') && (
                <Button variant="outline" size="sm">
                  催单
                </Button>
              )}
              
              {order.status === 'ready' && (
                <Button size="sm" className="bg-primary hover:bg-primary/90">
                  已取餐
                </Button>
              )}
              
              {order.status === 'completed' && !order.rating && (
                <Button variant="outline" size="sm" onClick={onRate}>
                  评价
                </Button>
              )}
              
              {order.rating && (
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      className={cn('w-4 h-4', i < order.rating! ? 'text-yellow-400' : 'text-gray-300')}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
