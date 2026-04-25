'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { canteens, orders } from '@/lib/data';
import { cn } from '@/lib/utils';
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Download,
  RefreshCcw,
  Building2,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle,
  Clock
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

export default function AdminFinancePage() {
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  // 计算统计数据
  const totalRevenue = orders
    .filter(o => o.status === 'completed')
    .reduce((sum, o) => sum + o.actualAmount, 0);

  const totalOrders = orders.filter(o => o.status === 'completed').length;
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

  // 模拟每日营收数据
  const revenueData = [
    { day: '周一', revenue: 6800, orders: 420 },
    { day: '周二', revenue: 7500, orders: 480 },
    { day: '周三', revenue: 8200, orders: 510 },
    { day: '周四', revenue: 7900, orders: 490 },
    { day: '周五', revenue: 9100, orders: 560 },
    { day: '周六', revenue: 5200, orders: 320 },
    { day: '周日', revenue: 4500, orders: 280 }
  ];

  // 各食堂营收
  const canteenRevenue = canteens.map(canteen => {
    const canteenOrders = orders.filter(o => o.canteenId === canteen.id && o.status === 'completed');
    const revenue = canteenOrders.reduce((sum, o) => sum + o.actualAmount, 0);
    return {
      name: canteen.name,
      revenue,
      orders: canteenOrders.length,
      color: canteen.id === 'canteen-1' ? '#FF6B35' :
             canteen.id === 'canteen-2' ? '#4ECDC4' :
             canteen.id === 'canteen-3' ? '#FFE66D' : '#9B59B6'
    };
  });

  // 模拟退款申请
  const refundApplications = [
    {
      id: 'refund-1',
      orderId: 'order-1',
      canteenName: '第一食堂',
      amount: 21.00,
      reason: '菜品质量问题',
      status: 'pending',
      applyTime: '2024-06-10 14:30'
    },
    {
      id: 'refund-2',
      orderId: 'order-2',
      canteenName: '第二食堂',
      amount: 10.00,
      reason: '味道不佳',
      status: 'pending',
      applyTime: '2024-06-10 13:45'
    }
  ];

  const stats = [
    {
      title: '本周营收',
      value: `¥${(totalRevenue + 10000).toLocaleString()}`,
      change: '+12%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bg: 'bg-green-50'
    },
    {
      title: '本周订单',
      value: totalOrders + 560,
      change: '+8%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      title: '客单价',
      value: `¥${avgOrderValue.toFixed(2)}`,
      change: '-3%',
      trend: 'down',
      icon: DollarSign,
      color: 'text-orange-600',
      bg: 'bg-orange-50'
    },
    {
      title: '退款金额',
      value: '¥156.00',
      change: '-15%',
      trend: 'down',
      icon: RefreshCcw,
      color: 'text-red-600',
      bg: 'bg-red-50'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">财务管理</h1>
          <p className="text-muted-foreground mt-1">
            财务数据更新时间：{new Date().toLocaleString()}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-1" />
            导出报表
          </Button>
        </div>
      </div>

      {/* 时间选择 */}
      <div className="flex items-center gap-2">
        <Tabs value={selectedPeriod} onValueChange={setSelectedPeriod}>
          <TabsList>
            <TabsTrigger value="day">今日</TabsTrigger>
            <TabsTrigger value="week">本周</TabsTrigger>
            <TabsTrigger value="month">本月</TabsTrigger>
            <TabsTrigger value="year">本年</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', stat.bg)}>
                    <Icon className={cn('w-6 h-6', stat.color)} />
                  </div>
                  <Badge variant={stat.trend === 'up' ? 'default' : 'secondary'} className={stat.trend === 'up' ? 'bg-green-500' : 'bg-orange-500'}>
                    {stat.trend === 'up' ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                    {stat.change}
                  </Badge>
                </div>
                <div className="mt-4">
                  <p className="text-3xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* 营收趋势 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">营收趋势</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E8E8E8" />
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #E8E8E8',
                      borderRadius: '8px'
                    }}
                    formatter={(value: number) => [`¥${value.toLocaleString()}`, '营收']}
                  />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#4ECDC4"
                    strokeWidth={3}
                    dot={{ fill: '#4ECDC4', r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* 各食堂营收占比 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">各食堂营收占比</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-8">
              <div className="h-[200px] w-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={canteenRevenue}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="revenue"
                    >
                      {canteenRevenue.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: number) => [`¥${value.toLocaleString()}`, '营收']}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex-1 space-y-3">
                {canteenRevenue.map((item) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm">{item.name}</span>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">¥{item.revenue.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">{item.orders} 单</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 退款申请 */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">退款申请</CardTitle>
            <Badge variant="secondary">{refundApplications.length} 待处理</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>订单号</TableHead>
                <TableHead>食堂</TableHead>
                <TableHead>金额</TableHead>
                <TableHead>原因</TableHead>
                <TableHead>申请时间</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {refundApplications.map((app) => (
                <TableRow key={app.id}>
                  <TableCell className="font-mono">{app.orderId}</TableCell>
                  <TableCell>{app.canteenName}</TableCell>
                  <TableCell className="text-red-600 font-medium">¥{app.amount.toFixed(2)}</TableCell>
                  <TableCell>{app.reason}</TableCell>
                  <TableCell className="text-muted-foreground">{app.applyTime}</TableCell>
                  <TableCell>
                    <Badge className="bg-yellow-100 text-yellow-700 gap-1">
                      <Clock className="w-3 h-3" />
                      待处理
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-green-500 hover:bg-green-600">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        通过
                      </Button>
                      <Button size="sm" variant="outline">
                        拒绝
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* 对账单 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">食堂对账单</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>食堂名称</TableHead>
                <TableHead>订单数</TableHead>
                <TableHead>应收金额</TableHead>
                <TableHead>优惠金额</TableHead>
                <TableHead>实收金额</TableHead>
                <TableHead>结算状态</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {canteens.map((canteen) => {
                const canteenOrders = orders.filter(o => o.canteenId === canteen.id && o.status === 'completed');
                const revenue = canteenOrders.reduce((sum, o) => sum + o.actualAmount, 0);
                const discount = canteenOrders.reduce((sum, o) => sum + o.discountAmount, 0);
                return (
                  <TableRow key={canteen.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-primary" />
                        {canteen.name}
                      </div>
                    </TableCell>
                    <TableCell>{canteenOrders.length}</TableCell>
                    <TableCell>¥{(revenue + discount).toFixed(2)}</TableCell>
                    <TableCell className="text-green-600">-¥{discount.toFixed(2)}</TableCell>
                    <TableCell className="font-medium">¥{revenue.toFixed(2)}</TableCell>
                    <TableCell>
                      <Badge className="bg-green-100 text-green-700">已结算</Badge>
                    </TableCell>
                    <TableCell>
                      <Button size="sm" variant="outline">
                        查看详情
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
