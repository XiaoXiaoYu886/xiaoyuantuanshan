'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/header';
import { BottomNav } from '@/components/bottom-nav';
import { CartItem, CartSummary } from '@/components/cart';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useApp } from '@/lib/store';
import { canteens } from '@/lib/data';
import type { Coupon } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Ticket, ChevronRight, Clock, MapPin, CreditCard } from 'lucide-react';

export default function CartPage() {
  const router = useRouter();
  const { state, getCartTotal, clearCart, updateBalance, applyCoupon, createOrder } = useApp();
  const [selectedPickup, setSelectedPickup] = useState<'dine-in' | 'takeout'>('takeout');
  const [selectedTime, setSelectedTime] = useState('12:30');
  const [selectedPayment, setSelectedPayment] = useState<'balance' | 'wechat' | 'alipay'>('balance');
  const [selectedCoupon, setSelectedCoupon] = useState<string | null>(null);

  const couponList = state.coupons;

  const totalPrice = getCartTotal();
  const couponDiscount = selectedCoupon ? couponList.find((c: Coupon) => c.id === selectedCoupon)?.value || 0 : 0;
  const actualPrice = Math.max(0, totalPrice - couponDiscount);

  const availableCoupons = couponList.filter((c: Coupon) => c.status === 'available' && totalPrice >= c.minAmount);

  // 获取当前餐别
  const mealTypeLabels = {
    breakfast: '早餐',
    lunch: '午餐',
    dinner: '晚餐',
    lateNight: '夜宵'
  };

  const handleCheckout = () => {
    if (state.cart.length === 0) {
      alert('购物车是空的');
      return;
    }

    if (selectedPayment === 'balance' && state.user.balance < totalPrice) {
      alert('余额不足');
      return;
    }

    // 创建订单
    const selectedCouponObj = couponList.find((c: Coupon) => c.id === selectedCoupon);
    const canteenId = state.cart[0]?.dish.canteenId || '';
    const canteenName = canteens.find(c => c.id === canteenId)?.name || '未知食堂';

    const orderData = {
      userId: state.user.id,
      userName: state.user.name,
      canteenId,
      canteenName,
      items: state.cart.map(item => ({
        dishId: item.dish.id,
        dishName: item.dish.name,
        quantity: item.quantity,
        price: item.dish.price,
        isSmallPortion: item.isSmallPortion,
        notes: item.notes || ''
      })),
      totalAmount: totalPrice,
      actualAmount: actualPrice,
      discountAmount: totalPrice - actualPrice,
      paymentMethod: selectedPayment,
      mealType: state.selectedMealType,
      pickupTime: selectedTime,
      pickupMethod: selectedPickup,
      diningMode: selectedPickup,
      pickupCode: String(Math.floor(1000 + Math.random() * 9000)),
      couponId: selectedCouponObj?.id,
      couponName: selectedCouponObj?.name,
      status: 'pending' as const,
      statusText: '待接单',
      rating: 0,
      comment: ''
    };

    // 扣除余额
    if (selectedPayment === 'balance') {
      const newBalance = state.user.balance - actualPrice;
      updateBalance(newBalance);
    }

    // 使用优惠券
    if (selectedCoupon) {
      applyCoupon(selectedCoupon);
    }

    // 创建订单
    const newOrder = createOrder(orderData);

    // 清空购物车
    clearCart();

    alert('下单成功');

    // 跳转到成功页面，传递订单信息
    router.push('/order/success?orderId=' + newOrder.id);
  };

  if (state.cart.length === 0) {
    return (
      <div className="min-h-screen bg-background pb-20">
        <Header title="购物车" showSearch={false} />
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
          <svg
            className="w-32 h-32 text-muted-foreground/30"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          <h3 className="mt-4 text-lg font-medium text-center">购物车是空的</h3>
          <p className="text-sm text-muted-foreground text-center mt-1">
            快去挑选喜欢的菜品吧
          </p>
          <Button
            className="mt-6 bg-primary hover:bg-primary/90"
            onClick={() => router.push('/menu')}
          >
            去逛逛
          </Button>
        </div>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-36">
      <Header title="购物车" showSearch={false} />

      {/* 购物车列表 */}
      <div className="px-4 py-4">
        <CartItem />
      </div>

      {/* 优惠券 */}
      <div className="px-4 mt-2">
        <Sheet>
          <SheetTrigger asChild>
            <button className="w-full flex items-center justify-between p-4 bg-card rounded-xl border border-border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Ticket className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left">
                  <p className="font-medium text-sm">
                    {availableCoupons.length > 0 ? `${availableCoupons.length} 张优惠券可用` : '暂无优惠券'}
                  </p>
                  {selectedCoupon && (
                    <p className="text-xs text-primary">已优惠 ¥{couponDiscount.toFixed(2)}</p>
                  )}
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </SheetTrigger>
          <SheetContent side="bottom" className="max-h-[70vh]">
            <SheetHeader>
              <SheetTitle>选择优惠券</SheetTitle>
            </SheetHeader>
            <div className="mt-4 space-y-3">
              {availableCoupons.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  暂无符合条件的优惠券
                </div>
              ) : (
                availableCoupons.map((coupon) => (
                  <button
                    key={coupon.id}
                    onClick={() => setSelectedCoupon(selectedCoupon === coupon.id ? null : coupon.id)}
                    className={cn(
                      'w-full p-4 rounded-xl border-2 text-left transition-all',
                      selectedCoupon === coupon.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-primary">
                          {coupon.type === 'fullReduction' ? `满${coupon.minAmount}减${coupon.value}` : `${coupon.value}折`}
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">{coupon.name}</p>
                      </div>
                      <div className={cn(
                        'w-5 h-5 rounded-full border-2 flex items-center justify-center',
                        selectedCoupon === coupon.id
                          ? 'border-primary bg-primary'
                          : 'border-muted-foreground'
                      )}>
                        {selectedCoupon === coupon.id && (
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                    </div>
                  </button>
                ))
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* 结算信息 */}
      <div className="px-4 mt-4 space-y-3">
        {/* 取餐方式 */}
        <div className="p-4 bg-card rounded-xl border border-border">
          <h3 className="font-medium mb-3">取餐方式</h3>
          <RadioGroup value={selectedPickup} onValueChange={(v) => setSelectedPickup(v as 'dine-in' | 'takeout')}>
            <div className="flex gap-3">
              <div className="flex-1">
                <RadioGroupItem value="takeout" id="takeout" className="peer sr-only" />
                <Label
                  htmlFor="takeout"
                  className={cn(
                    'flex items-center justify-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all',
                    selectedPickup === 'takeout'
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-border hover:border-primary/50'
                  )}
                >
                  <MapPin className="w-5 h-5" />
                  <span className="font-medium">到店自取</span>
                </Label>
              </div>
              <div className="flex-1">
                <RadioGroupItem value="dine-in" id="dine-in" className="peer sr-only" />
                <Label
                  htmlFor="dine-in"
                  className={cn(
                    'flex items-center justify-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all',
                    selectedPickup === 'dine-in'
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-border hover:border-primary/50'
                  )}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  <span className="font-medium">堂食</span>
                </Label>
              </div>
            </div>
          </RadioGroup>
        </div>

        {/* 取餐时间 */}
        <div className="p-4 bg-card rounded-xl border border-border">
          <h3 className="font-medium mb-3 flex items-center gap-2">
            <Clock className="w-5 h-5" />
            预计取餐时间
          </h3>
          <div className="grid grid-cols-4 gap-2">
            {['12:00', '12:15', '12:30', '12:45', '13:00', '13:15', '13:30', '17:30'].map((time) => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={cn(
                  'p-2 rounded-lg text-sm font-medium transition-all',
                  selectedTime === time
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted hover:bg-muted/80'
                )}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        {/* 支付方式 */}
        <div className="p-4 bg-card rounded-xl border border-border">
          <h3 className="font-medium mb-3 flex items-center gap-2">
            <CreditCard className="w-5 h-5" />
            支付方式
          </h3>
          <RadioGroup value={selectedPayment} onValueChange={(v) => setSelectedPayment(v as 'balance' | 'wechat' | 'alipay')}>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 rounded-lg border border-border hover:border-primary/50 cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center">
                    <span className="text-green-500 font-bold text-sm">校园</span>
                  </div>
                  <div>
                    <p className="font-medium">校园卡</p>
                    <p className="text-xs text-muted-foreground">余额 ¥{state.user.balance.toFixed(2)}</p>
                  </div>
                </div>
                <RadioGroupItem value="balance" />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg border border-border hover:border-primary/50 cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-600/10 flex items-center justify-center">
                    <span className="text-green-600 font-bold text-xs">微信</span>
                  </div>
                  <p className="font-medium">微信支付</p>
                </div>
                <RadioGroupItem value="wechat" />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg border border-border hover:border-primary/50 cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center">
                    <span className="text-blue-500 font-bold text-xs">支付宝</span>
                  </div>
                  <p className="font-medium">支付宝</p>
                </div>
                <RadioGroupItem value="alipay" />
              </div>
            </div>
          </RadioGroup>
        </div>

        {/* 订单备注 */}
        <div className="p-4 bg-card rounded-xl border border-border">
          <h3 className="font-medium mb-3">订单备注</h3>
          <input
            type="text"
            placeholder="口味、偏好等要求（选填）"
            className="w-full h-10 px-3 bg-muted rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      {/* 结算栏 */}
      <CartSummary onCheckout={handleCheckout} />
    </div>
  );
}
