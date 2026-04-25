'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function OrderSuccessPage() {
  const router = useRouter();
  const [countdown, setCountdown] = useState(3);
  const [pickupCode] = useState(() => `A${Math.floor(Math.random() * 9000 + 1000)}`);

  useEffect(() => {
    if (countdown <= 0) return;
    
    const timer = setTimeout(() => {
      setCountdown(countdown - 1);
      if (countdown <= 1) {
        router.push('/profile');
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown, router]);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* 成功动画 */}
        <div className="text-center mb-8">
          <div className="w-24 h-24 mx-auto rounded-full bg-success/10 flex items-center justify-center mb-6 animate-scale-in">
            <svg
              className="w-12 h-12 text-success"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold">下单成功</h1>
          <p className="text-muted-foreground mt-2">正在通知商家准备您的餐品</p>
        </div>

        {/* 订单信息卡片 */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-muted-foreground">取餐码</span>
              <span className="text-3xl font-bold font-number text-primary tracking-widest">
                {pickupCode}
              </span>
            </div>
            <div className="h-px bg-border my-4" />
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">食堂</span>
                <span className="font-medium">第一食堂</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">取餐窗口</span>
                <span className="font-medium">3号窗口</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">预计时间</span>
                <span className="font-medium">12:30 左右</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 提示信息 */}
        <Card className="bg-primary/5 border-primary/20 mb-6">
          <CardContent className="p-4">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="text-sm">
                <p className="font-medium text-primary">取餐提醒</p>
                <p className="text-muted-foreground mt-1">
                  请在取餐时间内到指定窗口凭取餐码取餐，订单状态有更新时会推送通知给您。
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 操作按钮 */}
        <div className="space-y-3">
          <Button
            className="w-full bg-primary hover:bg-primary/90"
            onClick={() => router.push('/profile')}
          >
            查看订单详情
          </Button>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => router.push('/')}
          >
            返回首页
          </Button>
        </div>

        {/* 倒计时提示 */}
        <p className="text-center text-sm text-muted-foreground mt-6">
          {countdown}秒后自动跳转...
        </p>
      </div>
    </div>
  );
}
