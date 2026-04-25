'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Star, Users, Clock, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Canteen } from '@/lib/types';
import { cn } from '@/lib/utils';

interface CanteenCardProps {
  canteen: Canteen;
  compact?: boolean;
}

export function CanteenCard({ canteen, compact = false }: CanteenCardProps) {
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

  if (compact) {
    return (
      <Card className="overflow-hidden card-hover cursor-pointer" onClick={() => {}}>
        <div className="relative h-20 w-20 flex-shrink-0">
          <Image
            src={canteen.image}
            alt={canteen.name}
            fill
            sizes="80px"
            className="object-cover"
          />
        </div>
        <CardContent className="p-2 flex-1">
          <div className="flex items-center gap-1">
            <span className={cn('w-2 h-2 rounded-full', getStatusColor())} />
            <span className="text-xs text-muted-foreground">{getStatusText()}</span>
          </div>
          <h3 className="font-medium text-sm truncate mt-1">{canteen.name}</h3>
          <div className="flex items-center gap-1 mt-1">
            <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
            <span className="text-xs">{canteen.rating}</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Link href={`/canteen/${canteen.id}`}>
      <Card className="overflow-hidden card-hover">
        <div className="relative h-32">
          <Image
            src={canteen.image}
            alt={canteen.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          
          {/* 状态标签 */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5">
            <span className={cn('w-2.5 h-2.5 rounded-full', getStatusColor())} />
            <span className="text-white text-sm font-medium">{getStatusText()}</span>
          </div>

          {/* 标签 */}
          <div className="absolute top-3 right-3 flex gap-1">
            {canteen.tags.slice(0, 2).map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="bg-white/90 text-foreground text-[10px] px-1.5"
              >
                {tag}
              </Badge>
            ))}
          </div>

          {/* 底部信息 */}
          <div className="absolute bottom-3 left-3 right-3 text-white">
            <h3 className="font-semibold text-lg">{canteen.name}</h3>
            <div className="flex items-center gap-4 mt-1 text-sm">
              <span className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                {canteen.rating}
              </span>
              <span className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                {canteen.waitingCount}人排队
              </span>
            </div>
          </div>
        </div>
        
        <CardContent className="p-3">
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-1 text-muted-foreground">
              <MapPin className="w-4 h-4" />
              {canteen.location}
            </span>
            <span className="flex items-center gap-1 text-muted-foreground">
              <Clock className="w-4 h-4" />
              {canteen.businessHours.lunch.start}-{canteen.businessHours.lunch.end}
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              今日已售 {canteen.salesCount.toLocaleString()} 单
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
