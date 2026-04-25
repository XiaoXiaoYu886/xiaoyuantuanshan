'use client';

import Image from 'next/image';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useApp } from '@/lib/store';
import { cn } from '@/lib/utils';

export function CartItem() {
  const { state, updateQuantity, removeFromCart } = useApp();

  if (state.cart.length === 0) {
    return (
      <div className="text-center py-12">
        <svg
          className="w-24 h-24 mx-auto text-muted-foreground/30"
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
        <h3 className="mt-4 text-lg font-medium">购物车是空的</h3>
        <p className="text-sm text-muted-foreground mt-1">
          快去挑选喜欢的菜品吧
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {state.cart.map((item) => (
        <Card key={`${item.dish.id}-${item.isSmallPortion}`} className="overflow-hidden">
          <CardContent className="p-3">
            <div className="flex gap-3">
              <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden">
                <Image
                  src={item.dish.image}
                  alt={item.dish.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
                {item.isSmallPortion && (
                  <span className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-[10px] text-center py-0.5">
                    小份
                  </span>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-sm truncate">{item.dish.name}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {item.dish.tags.slice(0, 2).join(' / ')}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-6 h-6 text-muted-foreground hover:text-destructive -mr-1 -mt-1"
                    onClick={() => removeFromCart(item.dish.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                
                <div className="flex items-center justify-between mt-2">
                  <span className="text-primary font-bold">
                    ¥{((item.isSmallPortion ? item.dish.price * 0.6 : item.dish.price) * item.quantity).toFixed(2)}
                  </span>
                  
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="w-7 h-7 rounded-full"
                      onClick={() => updateQuantity(item.dish.id, item.quantity - 1)}
                    >
                      <Minus className="w-3 h-3" />
                    </Button>
                    <span className="w-6 text-center font-medium text-sm">
                      {item.quantity}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="w-7 h-7 rounded-full"
                      onClick={() => updateQuantity(item.dish.id, item.quantity + 1)}
                    >
                      <Plus className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

interface CartSummaryProps {
  onCheckout: () => void;
  disabled?: boolean;
}

export function CartSummary({ onCheckout, disabled }: CartSummaryProps) {
  const { state, getCartTotal, getCartCount } = useApp();
  const total = getCartTotal();
  const count = getCartCount();
  const minAmount = 15; // 起送价

  if (state.cart.length === 0) {
    return null;
  }

  const isBelowMin = total < minAmount;

  return (
    <div className="fixed bottom-16 left-0 right-0 z-40 bg-card border-t border-border safe-area-bottom">
      <div className="mx-auto max-w-lg">
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-muted-foreground">
              共 <span className="text-primary font-medium">{count}</span> 件
              {isBelowMin && (
                <span className="text-warning ml-2">
                  差 ¥{(minAmount - total).toFixed(2)} 起送
                </span>
              )}
            </div>
            <div className="text-right">
              <span className="text-sm text-muted-foreground">合计 </span>
              <span className="text-xl font-bold text-primary">
                ¥{total.toFixed(2)}
              </span>
            </div>
          </div>
          
          <Button
            className="w-full bg-primary hover:bg-primary/90"
            size="lg"
            onClick={onCheckout}
            disabled={disabled || isBelowMin}
          >
            {isBelowMin ? `还差 ¥${(minAmount - total).toFixed(2)} 起送` : '去结算'}
          </Button>
        </div>
      </div>
    </div>
  );
}
