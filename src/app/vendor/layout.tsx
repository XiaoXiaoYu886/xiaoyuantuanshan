'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  ClipboardList,
  UtensilsCrossed,
  MessageSquare,
  BarChart3,
  Settings,
  ChevronLeft
} from 'lucide-react';

const navItems = [
  { href: '/vendor', icon: LayoutDashboard, label: '工作台' },
  { href: '/vendor/orders', icon: ClipboardList, label: '订单管理' },
  { href: '/vendor/dishes', icon: UtensilsCrossed, label: '菜品管理' },
  { href: '/vendor/reviews', icon: MessageSquare, label: '评价管理' },
  { href: '/vendor/stats', icon: BarChart3, label: '数据统计' },
  { href: '/vendor/settings', icon: Settings, label: '设置' }
];

export default function VendorLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-background flex">
      {/* 侧边栏 - 桌面端 */}
      <aside className="hidden lg:flex flex-col w-64 bg-card border-r border-border">
        <div className="p-4 border-b border-border">
          <Link href="/" className="flex items-center gap-2">
            <ChevronLeft className="w-5 h-5 text-muted-foreground" />
            <span className="font-semibold">返回学生端</span>
          </Link>
        </div>
        
        <div className="p-4 border-b border-border">
          <h1 className="text-lg font-bold text-primary">商家后台</h1>
          <p className="text-sm text-muted-foreground mt-1">第一食堂</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-primary font-bold">店</span>
            </div>
            <div>
              <p className="font-medium text-sm">第一食堂</p>
              <p className="text-xs text-muted-foreground">营业中</p>
            </div>
          </div>
        </div>
      </aside>

      {/* 主内容区 */}
      <main className="flex-1">
        {/* 顶部导航 - 移动端 */}
        <header className="lg:hidden sticky top-0 z-40 bg-card border-b border-border">
          <div className="flex items-center justify-between h-14 px-4">
            <Link href="/" className="flex items-center gap-2">
              <ChevronLeft className="w-5 h-5" />
              <span className="font-semibold">商家后台</span>
            </Link>
            <div className="flex items-center gap-2">
              <span className="text-xs px-2 py-1 bg-success/10 text-success rounded-full">
                营业中
              </span>
            </div>
          </div>
          
          {/* 移动端底部导航 */}
          <nav className="flex items-center justify-around h-14 bg-card border-t border-border">
            {navItems.slice(0, 5).map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex flex-col items-center gap-1 px-2 py-1',
                    isActive ? 'text-primary' : 'text-muted-foreground'
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-[10px]">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </header>

        {/* 内容 */}
        <div className="p-4 lg:p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
