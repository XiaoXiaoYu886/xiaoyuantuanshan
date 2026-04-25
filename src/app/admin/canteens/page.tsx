'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { canteens } from '@/lib/data';
import { cn } from '@/lib/utils';
import {
  Building2,
  MapPin,
  Clock,
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  Star,
  Users
} from 'lucide-react';

export default function AdminCanteensPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddDialog, setShowAddDialog] = useState(false);

  const filteredCanteens = canteens.filter(canteen =>
    canteen.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    canteen.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">食堂管理</h1>
          <p className="text-muted-foreground mt-1">
            共 {canteens.length} 个食堂，{canteens.filter(c => c.status === 'open').length} 个营业中
          </p>
        </div>
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-1" />
              添加食堂
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>添加新食堂</DialogTitle>
            </DialogHeader>
            <AddCanteenForm onSuccess={() => setShowAddDialog(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {/* 搜索 */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="搜索食堂名称或位置..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* 食堂列表 */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCanteens.map((canteen) => (
          <Card key={canteen.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative h-40">
              <Image
                src={canteen.image}
                alt={canteen.name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <Badge
                className={cn(
                  'absolute top-3 right-3',
                  canteen.status === 'open' && 'bg-green-500',
                  canteen.status === 'closed' && 'bg-gray-500',
                  canteen.status === 'maintenance' && 'bg-yellow-500'
                )}
              >
                {canteen.status === 'open' ? '营业中' : canteen.status === 'closed' ? '已打烊' : '维护中'}
              </Badge>
              <div className="absolute bottom-3 left-3 text-white">
                <h3 className="font-bold text-lg">{canteen.name}</h3>
              </div>
            </div>
            <CardContent className="p-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  {canteen.location}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  {canteen.businessHours.lunch.start} - {canteen.businessHours.lunch.end}
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="font-medium">{canteen.rating}</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Users className="w-4 h-4" />
                    今日 {canteen.waitingCount} 人排队
                  </div>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Eye className="w-4 h-4 mr-1" />
                    查看
                  </Button>
                  <Button variant="outline" size="sm">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm" className="text-destructive">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredCanteens.length === 0 && (
        <div className="text-center py-12">
          <Building2 className="w-16 h-16 mx-auto text-muted-foreground/30" />
          <p className="mt-4 text-muted-foreground">未找到匹配的食堂</p>
        </div>
      )}
    </div>
  );
}

function AddCanteenForm({ onSuccess }: { onSuccess: () => void }) {
  return (
    <form className="space-y-4">
      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium">食堂名称</label>
          <Input placeholder="输入食堂名称" className="mt-1" />
        </div>
        <div>
          <label className="text-sm font-medium">位置</label>
          <Input placeholder="输入食堂位置" className="mt-1" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">营业开始时间</label>
            <Input type="time" defaultValue="06:30" className="mt-1" />
          </div>
          <div>
            <label className="text-sm font-medium">营业结束时间</label>
            <Input type="time" defaultValue="22:00" className="mt-1" />
          </div>
        </div>
        <div>
          <label className="text-sm font-medium">食堂图片</label>
          <div className="mt-1 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
            <Plus className="w-8 h-8 mx-auto text-muted-foreground" />
            <p className="text-sm text-muted-foreground mt-2">点击上传图片</p>
          </div>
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
