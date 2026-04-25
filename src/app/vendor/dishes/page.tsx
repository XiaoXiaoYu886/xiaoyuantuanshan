'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { dishes as allDishes, dishCategories } from '@/lib/data';
import { cn } from '@/lib/utils';
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Copy,
  Flame,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';

export default function VendorDishesPage() {
  const [dishes, setDishes] = useState(() =>
    allDishes.filter(d => d.canteenId === 'canteen-1')
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAddDialog, setShowAddDialog] = useState(false);

  const filteredDishes = dishes.filter(dish => {
    const matchesSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || dish.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleStock = (dishId: string) => {
    setDishes(prev =>
      prev.map(d =>
        d.id === dishId
          ? { ...d, status: d.status === 'available' ? 'soldout' : 'available' as const }
          : d
      )
    );
  };

  const categories = [
    { id: 'all', name: '全部' },
    ...dishCategories.filter(c => c.id !== 'all').map(c => ({
      id: c.id,
      name: c.name
    }))
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">菜品管理</h1>
          <p className="text-muted-foreground mt-1">
            共 {dishes.length} 个菜品，在售 {dishes.filter(d => d.status === 'available').length} 个
          </p>
        </div>
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-1" />
              添加菜品
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>添加新菜品</DialogTitle>
            </DialogHeader>
            <AddDishForm onSuccess={() => setShowAddDialog(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {/* 搜索和筛选 */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="搜索菜品..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto">
          {categories.map((cat) => (
            <Button
              key={cat.id}
              variant={selectedCategory === cat.id ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.name}
            </Button>
          ))}
        </div>
      </div>

      {/* 菜品列表 */}
      <div className="grid gap-4">
        {filteredDishes.map((dish) => (
          <Card key={dish.id}>
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium truncate">{dish.name}</h3>
                    {dish.tags.includes('招牌') && (
                      <Badge variant="secondary" className="tag-hot text-[10px]">招牌</Badge>
                    )}
                    {dish.tags.includes('热销') && (
                      <Badge variant="secondary" className="tag-new text-[10px]">热销</Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {dish.description}
                  </p>
                  <div className="flex items-center gap-4 mt-2 text-sm">
                    <span className="flex items-center gap-1">
                      <Flame className="w-3 h-3 text-orange-500" />
                      {dish.nutrition.calories}kcal
                    </span>
                    <span>月售 {dish.salesCount}</span>
                    <span>库存 {dish.stock}</span>
                  </div>
                </div>

                <div className="text-right flex-shrink-0">
                  <p className="text-lg font-bold text-primary">
                    ¥{dish.price.toFixed(2)}
                  </p>
                  {dish.originalPrice && (
                    <p className="text-sm text-muted-foreground line-through">
                      ¥{dish.originalPrice.toFixed(2)}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <div className="flex items-center gap-1">
                    <Switch
                      checked={dish.status === 'available'}
                      onCheckedChange={() => toggleStock(dish.id)}
                    />
                    <span className="text-xs text-muted-foreground">
                      {dish.status === 'available' ? '在售' : '售罄'}
                    </span>
                  </div>
                  
                  <Button variant="ghost" size="icon">
                    <Copy className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-destructive">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredDishes.length === 0 && (
        <div className="text-center py-12">
          <Search className="w-16 h-16 mx-auto text-muted-foreground/30" />
          <p className="mt-4 text-muted-foreground">未找到相关菜品</p>
        </div>
      )}
    </div>
  );
}

function AddDishForm({ onSuccess }: { onSuccess: () => void }) {
  return (
    <form className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <Label htmlFor="name">菜品名称</Label>
          <Input id="name" placeholder="输入菜品名称" className="mt-1" />
        </div>
        <div>
          <Label htmlFor="price">价格</Label>
          <Input id="price" type="number" placeholder="0.00" className="mt-1" />
        </div>
        <div>
          <Label htmlFor="stock">库存</Label>
          <Input id="stock" type="number" placeholder="100" className="mt-1" />
        </div>
        <div className="col-span-2">
          <Label htmlFor="category">分类</Label>
          <select id="category" className="w-full mt-1 h-10 px-3 bg-muted rounded-lg border border-input">
            {dishCategories.filter(c => c.id !== 'all').map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>
        <div className="col-span-2">
          <Label htmlFor="description">描述</Label>
          <textarea
            id="description"
            placeholder="输入菜品描述"
            className="w-full mt-1 h-20 px-3 py-2 bg-muted rounded-lg border border-input resize-none"
          />
        </div>
      </div>
      
      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onSuccess}>
          取消
        </Button>
        <Button type="submit" className="bg-primary hover:bg-primary/90">
          保存
        </Button>
      </div>
    </form>
  );
}
