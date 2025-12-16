"use client";

import { useMemo } from 'react';
import { usePayments } from '@/hooks/usePayments';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Skeleton } from '@/components/ui/skeleton';

interface CollectionChartProps {
  selectedBatchId: string;
}

export default function CollectionChart({ selectedBatchId }: CollectionChartProps) {
  const { data: paymentsData, isLoading } = usePayments({ ordering: '-created_at' });

  const chartData = useMemo(() => {
    if (!paymentsData?.results) return [];

    // Generate last 7 days data
    const today = new Date();
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date(today);
      date.setDate(date.getDate() - (6 - i));
      return date;
    });

    return last7Days.map((date) => {
      const dateStr = date.toISOString().split('T')[0];
      const dayPayments = paymentsData.results.filter(
        p => p.created_at.split('T')[0] === dateStr
      );

      const total = dayPayments.reduce((sum, p) => {
        const paymentTotal = p.transactions.reduce((tSum, t) => tSum + parseFloat(t.amount), 0);
        return sum + paymentTotal;
      }, 0);

      return {
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        amount: Math.round(total),
      };
    });
  }, [paymentsData]);

  if (isLoading) {
    return <Skeleton className="h-96 w-full" />;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Collection Trend (7 Days)</CardTitle>
        <CardDescription>Daily payment collection</CardDescription>
      </CardHeader>
      <CardContent>
        {chartData.length === 0 ? (
          <div className="flex items-center justify-center h-64 text-muted-foreground">
            No payment data available
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip 
                formatter={(value: any) => `₹${value}`}
                contentStyle={{ backgroundColor: 'rgba(0, 0, 0, 0.8)', border: 'none', borderRadius: '8px' }}
              />
              <Line
                type="monotone"
                dataKey="amount"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={{ fill: '#3b82f6', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}
