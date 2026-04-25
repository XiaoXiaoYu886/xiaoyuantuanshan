'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import {
  Search,
  Download,
  UserPlus,
  MoreHorizontal,
  Shield,
  AlertCircle,
  CheckCircle,
  XCircle
} from 'lucide-react';

interface Student {
  id: string;
  name: string;
  studentId: string;
  phone: string;
  balance: number;
  orders: number;
  status: 'normal' | 'restricted' | 'blocked';
  restrictions: string[];
  registeredAt: string;
}

export default function AdminUsersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  // 模拟用户数据
  const students: Student[] = [
    {
      id: 'user-1',
      name: '张小明',
      studentId: '2023012345',
      phone: '138****6789',
      balance: 258.50,
      orders: 45,
      status: 'normal',
      restrictions: [],
      registeredAt: '2023-09-01'
    },
    {
      id: 'user-2',
      name: '李小红',
      studentId: '2023012346',
      phone: '139****1234',
      balance: 156.00,
      orders: 32,
      status: 'normal',
      restrictions: ['不吃香菜'],
      registeredAt: '2023-09-01'
    },
    {
      id: 'user-3',
      name: '王大力',
      studentId: '2022015678',
      phone: '136****5678',
      balance: 89.50,
      orders: 68,
      status: 'restricted',
      restrictions: [],
      registeredAt: '2022-09-01'
    },
    {
      id: 'user-4',
      name: '赵敏',
      studentId: '2024018901',
      phone: '137****9012',
      balance: 320.00,
      orders: 12,
      status: 'normal',
      restrictions: ['清真'],
      registeredAt: '2024-02-15'
    },
    {
      id: 'user-5',
      name: '孙悟空',
      studentId: '2020012345',
      phone: '135****3456',
      balance: 0,
      orders: 156,
      status: 'blocked',
      restrictions: [],
      registeredAt: '2020-09-01'
    }
  ];

  const filteredStudents = students.filter(student => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.studentId.includes(searchQuery);
    const matchesStatus = selectedStatus === 'all' || student.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusConfig = (status: Student['status']) => {
    switch (status) {
      case 'normal':
        return { label: '正常', color: 'bg-green-100 text-green-700', icon: CheckCircle };
      case 'restricted':
        return { label: '受限', color: 'bg-yellow-100 text-yellow-700', icon: AlertCircle };
      case 'blocked':
        return { label: '封禁', color: 'bg-red-100 text-red-700', icon: XCircle };
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">用户管理</h1>
          <p className="text-muted-foreground mt-1">
            共 {students.length} 个用户，{students.filter(s => s.status === 'normal').length} 个正常
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-1" />
            导出数据
          </Button>
          <Button className="bg-primary hover:bg-primary/90">
            <UserPlus className="w-4 h-4 mr-1" />
            添加用户
          </Button>
        </div>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{students.filter(s => s.status === 'normal').length}</p>
                <p className="text-sm text-muted-foreground">正常用户</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{students.filter(s => s.status === 'restricted').length}</p>
                <p className="text-sm text-muted-foreground">受限用户</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                <XCircle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{students.filter(s => s.status === 'blocked').length}</p>
                <p className="text-sm text-muted-foreground">封禁用户</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 搜索和筛选 */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="搜索姓名或学号..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          {['all', 'normal', 'restricted', 'blocked'].map((status) => (
            <Button
              key={status}
              variant={selectedStatus === status ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedStatus(status)}
            >
              {status === 'all' ? '全部' : status === 'normal' ? '正常' : status === 'restricted' ? '受限' : '封禁'}
            </Button>
          ))}
        </div>
      </div>

      {/* 用户列表 */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>用户信息</TableHead>
                <TableHead>学号</TableHead>
                <TableHead>手机号</TableHead>
                <TableHead>余额</TableHead>
                <TableHead>订单数</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>特殊需求</TableHead>
                <TableHead>注册时间</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStudents.map((student) => {
                const statusConfig = getStatusConfig(student.status);
                const StatusIcon = statusConfig.icon;
                return (
                  <TableRow key={student.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-primary font-bold text-sm">
                            {student.name.charAt(0)}
                          </span>
                        </div>
                        <span className="font-medium">{student.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-sm">{student.studentId}</TableCell>
                    <TableCell>{student.phone}</TableCell>
                    <TableCell className="font-medium">¥{student.balance.toFixed(2)}</TableCell>
                    <TableCell>{student.orders}</TableCell>
                    <TableCell>
                      <Badge className={cn('gap-1', statusConfig.color)}>
                        <StatusIcon className="w-3 h-3" />
                        {statusConfig.label}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {student.restrictions.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {student.restrictions.map((r) => (
                            <Badge key={r} variant="outline" className="text-[10px]">
                              {r}
                            </Badge>
                          ))}
                        </div>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {student.registeredAt}
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {filteredStudents.length === 0 && (
        <div className="text-center py-12">
          <Search className="w-16 h-16 mx-auto text-muted-foreground/30" />
          <p className="mt-4 text-muted-foreground">未找到匹配的用户</p>
        </div>
      )}
    </div>
  );
}
