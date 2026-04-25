'use client';

import { useState, useMemo } from 'react';
import { Header } from '@/components/header';
import { BottomNav } from '@/components/bottom-nav';
import { DishCard } from '@/components/dish-card';
import { dishes, canteens, dishCategories } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { 
  Filter, Grid, List, Search, X, Flame, Leaf, Sprout, Moon,
  Dumbbell, Utensils, Soup, Cookie, Star, TrendingUp
} from 'lucide-react';
import { cn } from '@/lib/utils';

const iconMap: Record<string, React.ReactNode> = {
  'utensils': <Utensils className="w-4 h-4" />,
  'bowl-food': <Soup className="w-4 h-4" />,
  'noodles': <Soup className="w-4 h-4" />,
  'flame': <Flame className="w-4 h-4" />,
  'leaf': <Leaf className="w-4 h-4" />,
  'sprout': <Sprout className="w-4 h-4" />,
  'dumbbell': <Dumbbell className="w-4 h-4" />,
  'moon': <Moon className="w-4 h-4" />
};

type ViewMode = 'grid' | 'list';
type SortBy = 'default' | 'sales' | 'rating' | 'price-asc' | 'price-desc';

export default function MenuPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCanteen, setSelectedCanteen] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [sortBy, setSortBy] = useState<SortBy>('default');
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const allTags = ['招牌', '热销', '清淡', '微辣', '素食', '减脂', '清真'];

  // 筛选和排序
  const filteredDishes = useMemo(() => {
    let result = [...dishes];

    // 搜索过滤
    if (searchQuery) {
      result = result.filter(dish =>
        dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dish.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // 分类过滤
    if (selectedCategory !== 'all') {
      result = result.filter(dish => dish.category === selectedCategory);
    }

    // 食堂过滤
    if (selectedCanteen) {
      result = result.filter(dish => dish.canteenId === selectedCanteen);
    }

    // 价格过滤
    result = result.filter(dish => 
      dish.price >= priceRange[0] && dish.price <= priceRange[1]
    );

    // 标签过滤
    if (selectedTags.length > 0) {
      result = result.filter(dish =>
        selectedTags.some(tag => dish.tags.includes(tag))
      );
    }

    // 排序
    switch (sortBy) {
      case 'sales':
        result.sort((a, b) => b.salesCount - a.salesCount);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
    }

    return result;
  }, [searchQuery, selectedCategory, selectedCanteen, sortBy, priceRange, selectedTags]);

  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const clearFilters = () => {
    setSelectedCategory('all');
    setSelectedCanteen(null);
    setPriceRange([0, 100]);
    setSelectedTags([]);
    setSortBy('default');
  };

  const hasActiveFilters = 
    selectedCategory !== 'all' || 
    selectedCanteen !== null || 
    selectedTags.length > 0 ||
    priceRange[0] > 0 ||
    priceRange[1] < 100;

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header title="全部菜单" />

      {/* 搜索栏 */}
      <div className="px-4 py-3 bg-card border-b border-border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="搜索菜品名称..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 pl-10 pr-10 bg-muted rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          )}
        </div>
      </div>

      {/* 工具栏 */}
      <div className="sticky top-14 z-30 bg-background border-b border-border">
        <div className="flex items-center justify-between px-4 py-2">
          {/* 分类标签 */}
          <div className="flex-1 overflow-x-auto scrollbar-hide">
            <div className="flex gap-2">
              {dishCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={cn(
                    'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm whitespace-nowrap transition-all',
                    selectedCategory === cat.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  )}
                >
                  {iconMap[cat.icon]}
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* 筛选和视图切换 */}
          <div className="flex items-center gap-2 ml-3">
            <Sheet open={showFilters} onOpenChange={setShowFilters}>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="relative">
                  <Filter className="w-4 h-4" />
                  {hasActiveFilters && (
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full" />
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px]">
                <div className="h-full flex flex-col">
                  <div className="flex items-center justify-between pb-4 border-b">
                    <h2 className="font-semibold">筛选</h2>
                    {hasActiveFilters && (
                      <Button variant="ghost" size="sm" onClick={clearFilters}>
                        清除全部
                      </Button>
                    )}
                  </div>

                  <div className="flex-1 overflow-y-auto py-4 space-y-6">
                    {/* 价格区间 */}
                    <div>
                      <h3 className="font-medium mb-3">价格区间</h3>
                      <Slider
                        value={priceRange}
                        onValueChange={setPriceRange}
                        max={100}
                        step={1}
                        className="w-full"
                      />
                      <div className="flex items-center justify-between mt-2 text-sm text-muted-foreground">
                        <span>¥{priceRange[0]}</span>
                        <span>¥{priceRange[1]}</span>
                      </div>
                    </div>

                    {/* 食堂 */}
                    <div>
                      <h3 className="font-medium mb-3">选择食堂</h3>
                      <div className="space-y-2">
                        <button
                          onClick={() => setSelectedCanteen(null)}
                          className={cn(
                            'w-full text-left px-3 py-2 rounded-lg transition-colors',
                            selectedCanteen === null
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted hover:bg-muted/80'
                          )}
                        >
                          全部食堂
                        </button>
                        {canteens.map((canteen) => (
                          <button
                            key={canteen.id}
                            onClick={() => setSelectedCanteen(canteen.id)}
                            className={cn(
                              'w-full text-left px-3 py-2 rounded-lg transition-colors',
                              selectedCanteen === canteen.id
                                ? 'bg-primary text-primary-foreground'
                                : 'bg-muted hover:bg-muted/80'
                            )}
                          >
                            {canteen.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 标签 */}
                    <div>
                      <h3 className="font-medium mb-3">标签筛选</h3>
                      <div className="flex flex-wrap gap-2">
                        {allTags.map((tag) => (
                          <button
                            key={tag}
                            onClick={() => toggleTag(tag)}
                            className={cn(
                              'px-3 py-1.5 rounded-full text-sm transition-colors',
                              selectedTags.includes(tag)
                                ? 'bg-primary text-primary-foreground'
                                : 'bg-muted text-muted-foreground hover:bg-muted/80'
                            )}
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <Button
                      className="w-full bg-primary hover:bg-primary/90"
                      onClick={() => setShowFilters(false)}
                    >
                      完成筛选 ({filteredDishes.length} 个结果)
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>

            {/* 排序 */}
            <div className="flex items-center gap-1 border border-border rounded-lg">
              <button
                onClick={() => setSortBy('sales')}
                className={cn(
                  'p-2 transition-colors',
                  sortBy === 'sales' ? 'text-primary bg-primary/10' : 'text-muted-foreground'
                )}
                title="销量"
              >
                <TrendingUp className="w-4 h-4" />
              </button>
              <button
                onClick={() => setSortBy('rating')}
                className={cn(
                  'p-2 transition-colors',
                  sortBy === 'rating' ? 'text-primary bg-primary/10' : 'text-muted-foreground'
                )}
                title="评分"
              >
                <Star className="w-4 h-4" />
              </button>
            </div>

            {/* 视图切换 */}
            <div className="flex items-center gap-1 border border-border rounded-lg">
              <button
                onClick={() => setViewMode('grid')}
                className={cn(
                  'p-2 transition-colors',
                  viewMode === 'grid' ? 'text-primary bg-primary/10' : 'text-muted-foreground'
                )}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={cn(
                  'p-2 transition-colors',
                  viewMode === 'list' ? 'text-primary bg-primary/10' : 'text-muted-foreground'
                )}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 活跃筛选标签 */}
        {hasActiveFilters && (
          <div className="px-4 pb-2 flex flex-wrap gap-2">
            {selectedCategory !== 'all' && (
              <Badge variant="secondary" className="gap-1">
                {dishCategories.find(c => c.id === selectedCategory)?.name}
                <X
                  className="w-3 h-3 cursor-pointer"
                  onClick={() => setSelectedCategory('all')}
                />
              </Badge>
            )}
            {selectedCanteen && (
              <Badge variant="secondary" className="gap-1">
                {canteens.find(c => c.id === selectedCanteen)?.name}
                <X
                  className="w-3 h-3 cursor-pointer"
                  onClick={() => setSelectedCanteen(null)}
                />
              </Badge>
            )}
            {selectedTags.map((tag) => (
              <Badge key={tag} variant="secondary" className="gap-1">
                {tag}
                <X
                  className="w-3 h-3 cursor-pointer"
                  onClick={() => toggleTag(tag)}
                />
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* 结果统计 */}
      <div className="px-4 py-2 text-sm text-muted-foreground">
        共找到 {filteredDishes.length} 个菜品
      </div>

      {/* 菜品列表 */}
      <div className="px-4">
        {filteredDishes.length === 0 ? (
          <div className="text-center py-12">
            <Search className="w-16 h-16 mx-auto text-muted-foreground/30" />
            <h3 className="mt-4 text-lg font-medium">未找到相关菜品</h3>
            <p className="text-sm text-muted-foreground mt-1">
              试试调整筛选条件或关键词
            </p>
            <Button variant="outline" className="mt-4" onClick={clearFilters}>
              清除筛选
            </Button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-2 gap-3 pb-4">
            {filteredDishes.map((dish) => (
              <DishCard
                key={dish.id}
                dish={dish}
                showCanteen={!selectedCanteen}
                canteenName={canteens.find(c => c.id === dish.canteenId)?.name}
              />
            ))}
          </div>
        ) : (
          <div className="space-y-3 pb-4">
            {filteredDishes.map((dish) => (
              <DishCard
                key={dish.id}
                dish={dish}
                showCanteen={!selectedCanteen}
                canteenName={canteens.find(c => c.id === dish.canteenId)?.name}
              />
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
