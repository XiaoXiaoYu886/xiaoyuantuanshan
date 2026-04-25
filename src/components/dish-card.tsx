'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Star, Flame, Minus, Plus, Leaf, Heart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useApp } from '@/lib/store';
import type { Dish } from '@/lib/types';
import { cn } from '@/lib/utils';

interface DishCardProps {
  dish: Dish;
  showCanteen?: boolean;
  canteenName?: string;
  compact?: boolean;
}

export function DishCard({ dish, showCanteen, canteenName, compact = false }: DishCardProps) {
  const { addToCart, state } = useApp();
  const [isAdding, setIsAdding] = useState(false);

  const cartItem = state.cart.find(item => item.dish.id === dish.id);
  const quantity = cartItem?.quantity || 0;

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsAdding(true);
    addToCart(dish, false);
    setTimeout(() => setIsAdding(false), 300);
  };

  const tags = dish.tags.slice(0, 2);

  if (compact) {
    return (
      <Card className="overflow-hidden card-hover cursor-pointer" onClick={() => {}}>
        <div className="relative h-24">
          <Image
            src={dish.image}
            alt={dish.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          {dish.originalPrice && (
            <Badge className="absolute top-2 left-2 bg-primary text-primary-foreground text-[10px] px-1.5">
              特惠
            </Badge>
          )}
          {dish.stock < 10 && dish.status === 'available' && (
            <Badge className="absolute top-2 right-2 bg-warning text-white text-[10px] px-1.5">
              仅剩{dish.stock}
            </Badge>
          )}
        </div>
        <CardContent className="p-2">
          <h3 className="font-medium text-sm truncate">{dish.name}</h3>
          <div className="flex items-center gap-1 mt-1">
            <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
            <span className="text-xs text-muted-foreground">{dish.rating}</span>
          </div>
          <div className="flex items-center justify-between mt-2">
            <div>
              <span className="text-primary font-bold text-sm">¥{dish.price.toFixed(2)}</span>
              {dish.originalPrice && (
                <span className="text-xs text-muted-foreground line-through ml-1">
                  ¥{dish.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            {dish.status === 'available' ? (
              quantity === 0 ? (
                <Button
                  size="icon"
                  className="w-6 h-6 rounded-full"
                  onClick={handleAdd}
                >
                  <Plus className="w-3 h-3" />
                </Button>
              ) : (
                <div className="flex items-center gap-1 bg-muted rounded-full px-1">
                  <Button
                    size="icon"
                    variant="ghost"
                    className="w-5 h-5"
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                  >
                    <Minus className="w-3 h-3" />
                  </Button>
                  <span className="text-xs font-medium w-4 text-center">{quantity}</span>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="w-5 h-5"
                    onClick={handleAdd}
                  >
                    <Plus className="w-3 h-3" />
                  </Button>
                </div>
              )
            ) : (
              <Badge variant="secondary" className="text-[10px]">已售罄</Badge>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden card-hover cursor-pointer" onClick={() => {}}>
      <div className="relative h-36">
        <Image
          src={dish.image}
          alt={dish.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
        />
        <div className="absolute top-2 left-2 flex gap-1">
          {tags.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className={cn(
                'text-[10px] px-1.5',
                tag === '招牌' && 'tag-hot',
                tag === '热销' && 'tag-new',
                tag === '微辣' && 'bg-orange-100 text-orange-700'
              )}
            >
              {tag === '微辣' && <Flame className="w-2.5 h-2.5 mr-0.5" />}
              {tag}
            </Badge>
          ))}
        </div>
        {dish.originalPrice && (
          <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground text-[10px] px-1.5">
            特惠
          </Badge>
        )}
        {dish.stock < 10 && dish.status === 'available' && (
          <div className="absolute bottom-2 left-2 bg-warning/90 text-white text-[10px] px-2 py-0.5 rounded-full">
            仅剩{dish.stock}份
          </div>
        )}
      </div>
      <CardContent className="p-3">
        <h3 className="font-medium truncate">{dish.name}</h3>
        {showCanteen && canteenName && (
          <p className="text-xs text-muted-foreground mt-0.5">{canteenName}</p>
        )}
        
        {/* 营养标签 */}
        <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-0.5">
            <Flame className="w-3 h-3" />
            {dish.nutrition.calories}kcal
          </span>
          <span className="flex items-center gap-0.5">
            <Leaf className="w-3 h-3" />
            蛋白质{dish.nutrition.protein}g
          </span>
        </div>

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-1">
            <span className="text-primary font-bold text-lg">¥{dish.price.toFixed(2)}</span>
            {dish.originalPrice && (
              <span className="text-xs text-muted-foreground line-through">
                ¥{dish.originalPrice.toFixed(2)}
              </span>
            )}
            {dish.isSmallPortion && (
              <Badge variant="outline" className="text-[10px] ml-1">可小份</Badge>
            )}
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
            <span className="text-xs font-medium">{dish.rating}</span>
          </div>
        </div>

        {/* 操作按钮 */}
        <div className="mt-3">
          {dish.status === 'available' ? (
            quantity === 0 ? (
              <Button
                className="w-full bg-primary hover:bg-primary/90"
                size="sm"
                onClick={handleAdd}
              >
                <Plus className="w-4 h-4 mr-1" />
                加入购物车
              </Button>
            ) : (
              <div className="flex items-center justify-between bg-muted rounded-lg px-3 py-1.5">
                <Button
                  size="icon"
                  variant="ghost"
                  className="w-7 h-7"
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="font-medium">{quantity}</span>
                <Button
                  size="icon"
                  variant="ghost"
                  className="w-7 h-7"
                  onClick={handleAdd}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            )
          ) : (
            <Button className="w-full" size="sm" disabled>
              已售罄
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
