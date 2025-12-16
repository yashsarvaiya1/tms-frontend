"use client";

import { useState } from 'react';
import { usePayments } from '@/hooks/usePayments';
import PaymentTable from './PaymentTable';
import { Search, Receipt, TrendingUp } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useMemo } from 'react';

export default function PaymentsComponent() {
  const [search, setSearch] = useState('');
  
  const { data, isLoading } = usePayments({ 
    search: search || undefined,
    ordering: '-created_at'
  });

  // Calculate summary stats
  const stats = useMemo(() => {
    if (!data?.results) return null;
    
    const payments = data.results;
    const totalPayments = payments.length;
    const totalAmount = payments.reduce((sum, p) => {
      const paymentTotal = p.transactions.reduce((tSum, t) => tSum + parseFloat(t.amount), 0);
      return sum + paymentTotal;
    }, 0);
    const totalTransactions = payments.reduce((sum, p) => sum + p.transactions.length, 0);

    return { totalPayments, totalAmount, totalTransactions };
  }, [data]);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-[400px] w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Payment Records</h1>
        <p className="text-sm sm:text-base text-muted-foreground">View all payment transactions and history</p>
      </div>

      {/* Summary Stats */}
      {stats && (
        <div className="grid gap-3 sm:gap-4 grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="text-xs">Total Records</CardDescription>
              <CardTitle className="text-xl sm:text-2xl">{stats.totalPayments}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="text-xs">Total Amount</CardDescription>
              <CardTitle className="text-xl sm:text-2xl text-green-600">₹{stats.totalAmount.toFixed(0)}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="text-xs">Transactions</CardDescription>
              <CardTitle className="text-xl sm:text-2xl">{stats.totalTransactions}</CardTitle>
            </CardHeader>
          </Card>
        </div>
      )}

      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search by student name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      <PaymentTable payments={data?.results || []} />
    </div>
  );
}
