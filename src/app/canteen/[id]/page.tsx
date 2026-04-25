'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { Header } from '@/components/header';
import { BottomNav } from '@/components/bottom-nav';
import { DishCard } from '@/components/dish-card';
import { canteens, dishes as allDishes, dishCategories } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { Star, Users, Clock, MapPin, Phone, ChevronLeft, ChevronRight } from 'lucide-react';

export default function CanteenPage() {
  const params = useParams();
  const canteenId = params.id as string;
  const canteen = canteens.find(c => c.id === canteenId);
  const canteenDishes = allDishes.filter(d => d.canteenId === canteenId);
  const [selectedCategory, setSelectedCategory] = useState('all');

  if (!canteen) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p>食堂不存在</p>
      </div>
    );
  }

  const getStatusColor = () => {
    switch (canteen.status) {
      case 'open':
        return 'bg-success';
      case 'closed':
        return 'bg-destructive';
      case 'maintenance':
        return 'bg-warning';
    }
  };

  const getStatusText = () => {
    switch (canteen.status) {
      case 'open':
        return '营业中';
      case 'closed':
        return '已打烊';
      case 'maintenance':
        return '维护中';
    }
  };

  const filteredDishes = selectedCategory === 'all'
    ? canteenDishes
    : canteenDishes.filter(d => d.category === selectedCategory);

  const categories = [
    { id: 'all', name: '全部' },
    ...dishCategories.filter(c => c.id !== 'all').map(c => ({
      id: c.id,
      name: c.name
    }))
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* 顶部图片 */}
      <div className="relative h-56">
        <Image
          src={canteen.image}
          alt={canteen.name}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        
        {/* 返回按钮 */}
        <button
          onClick={() => history.back()}
          className="absolute top-4 left-4 w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* 收藏按钮 */}
        <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </button>

        {/* 食堂信息 */}
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <div className="flex items-center gap-2 mb-2">
            <span className={cn('w-2 h-2 rounded-full', getStatusColor())} />
            <span className="text-sm font-medium">{getStatusText()}</span>
          </div>
          <h1 className="text-2xl font-bold">{canteen.name}</h1>
          <div className="flex items-center gap-4 mt-2 text-sm text-white/80">
            <span className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              {canteen.rating}
            </span>
            <span>月售 {canteen.salesCount.toLocaleString()}</span>
            <span>{canteen.waitingCount}人排队</span>
          </div>
          <div className="flex gap-2 mt-3">
            {canteen.tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="bg-white/20 text-white text-[10px] px-2"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* 信息卡片 */}
      <div className="mx-4 -mt-6 relative z-10">
        <div className="bg-card rounded-xl shadow-lg p-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">位置</p>
                <p className="font-medium text-sm">{canteen.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">营业时间</p>
                <p className="font-medium text-sm">{canteen.businessHours.lunch.start}-{canteen.businessHours.lunch.end}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 公告 */}
      <div className="mx-4 mt-4">
        <div className="bg-warning/10 border border-warning/20 rounded-lg p-3">
          <p className="text-sm">
            <span className="font-medium text-warning">公告：</span>
            午餐高峰期预计排队15-20分钟，建议提前下单。
          </p>
        </div>
      </div>

      {/* 分类导航 */}
      <div className="mt-4 border-b border-border">
        <div className="flex overflow-x-auto px-4 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                'flex-shrink-0 px-4 py-3 text-sm font-medium border-b-2 transition-colors',
                selectedCategory === cat.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground'
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* 菜品列表 */}
      <div className="px-4 py-4">
        <p className="text-sm text-muted-foreground mb-3">
          共 {filteredDishes.length} 个菜品
        </p>
        <div className="grid grid-cols-2 gap-3">
          {filteredDishes.map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>

        {filteredDishes.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">该分类暂无菜品</p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
