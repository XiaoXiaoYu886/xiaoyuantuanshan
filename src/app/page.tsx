'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { BottomNav } from '@/components/bottom-nav';
import { CanteenCard } from '@/components/canteen-card';
import { DishCard } from '@/components/dish-card';
import { canteens, dishes, announcements } from '@/lib/data';
import { useApp } from '@/lib/store';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight, Flame, TrendingUp, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function HomePage() {
  const { state } = useApp();
  const [selectedMealType, setSelectedMealType] = useState<string>('lunch');

  const mealTypes = [
    { id: 'breakfast', label: '早餐', time: '06:30-08:30' },
    { id: 'lunch', label: '午餐', time: '11:00-13:00' },
    { id: 'dinner', label: '晚餐', time: '17:00-19:30' },
    { id: 'night', label: '夜宵', time: '20:00-22:00' }
  ];

  // 获取热门菜品
  const hotDishes = dishes
    .filter(d => d.status === 'available')
    .sort((a, b) => b.salesCount - a.salesCount)
    .slice(0, 6);

  // 获取推荐菜品
  const recommendedDishes = dishes
    .filter(d => d.tags.includes('招牌') && d.status === 'available')
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header title="校园团膳" showSearch={false} />

      {/* 公告轮播 */}
      <div className="mx-4 mt-4">
        <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-0">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm">{announcements[0].title}</p>
                <p className="text-xs text-muted-foreground truncate">
                  {announcements[0].content}
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 餐别选择 */}
      <div className="mx-4 mt-4">
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
          {mealTypes.map((meal) => (
            <button
              key={meal.id}
              onClick={() => setSelectedMealType(meal.id)}
              className={cn(
                'flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all',
                selectedMealType === meal.id
                  ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/30'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              )}
            >
              <span className="flex items-center gap-1.5">
                <Flame className="w-4 h-4" />
                {meal.label}
              </span>
              <span className="block text-[10px] opacity-70 mt-0.5">{meal.time}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 快捷入口 */}
      <div className="mx-4 mt-6">
        <div className="grid grid-cols-4 gap-3">
          {[
            { icon: '🍚', label: '主食套餐' },
            { icon: '🍜', label: '面食' },
            { icon: '🥗', label: '减脂餐' },
            { icon: '🍖', label: '清真' }
          ].map((item, i) => (
            <Link
              key={i}
              href={`/menu?category=${item.label}`}
              className="flex flex-col items-center p-3 bg-card rounded-xl card-hover"
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="text-xs text-muted-foreground mt-1.5">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* 推荐菜品 */}
      <section className="mt-6">
        <div className="flex items-center justify-between mx-4 mb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h2 className="font-semibold">今日推荐</h2>
          </div>
          <Link href="/menu" className="text-sm text-primary flex items-center">
            查看更多
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="flex gap-3 overflow-x-auto px-4 pb-4 -mx-4 scrollbar-hide">
          {recommendedDishes.map((dish) => (
            <div key={dish.id} className="flex-shrink-0 w-48">
              <DishCard dish={dish} compact />
            </div>
          ))}
        </div>
      </section>

      {/* 热门菜品 */}
      <section className="mt-6">
        <div className="flex items-center justify-between mx-4 mb-3">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-orange-500" />
            <h2 className="font-semibold">热门菜品</h2>
          </div>
          <Link href="/menu?sort=sales" className="text-sm text-primary flex items-center">
            查看更多
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-2 gap-3 px-4">
          {hotDishes.slice(0, 4).map((dish) => (
            <DishCard key={dish.id} dish={dish} compact />
          ))}
        </div>
      </section>

      {/* 食堂列表 */}
      <section className="mt-6 pb-4">
        <div className="flex items-center justify-between mx-4 mb-3">
          <h2 className="font-semibold">全部食堂</h2>
          <span className="text-sm text-muted-foreground">{canteens.length} 个食堂</span>
        </div>
        
        <div className="space-y-3 px-4">
          {canteens.map((canteen) => (
            <CanteenCard key={canteen.id} canteen={canteen} />
          ))}
        </div>
      </section>

      <BottomNav />
    </div>
  );
}
