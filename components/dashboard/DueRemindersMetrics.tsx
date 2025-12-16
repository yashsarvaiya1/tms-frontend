"use client";

import { useMemo } from 'react';
import { ActiveStudent } from '@/models/activeStudent';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, Calendar } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DueRemindersMetricsProps {
  reminders: ActiveStudent[];
}

export default function DueRemindersMetrics({ reminders }: DueRemindersMetricsProps) {
  // Sort by days_until_due (soonest first) and get top 5
  const topReminders = useMemo(() => {
    return reminders
      .filter(r => r.fee_status === 'DUE')
      .sort((a, b) => {
        const daysA = a.days_until_due ?? Infinity;
        const daysB = b.days_until_due ?? Infinity;
        return daysA - daysB;
      })
      .slice(0, 5);
  }, [reminders]);

  // Chart data - due amount by student
  const chartData = useMemo(() => {
    return topReminders.map(r => ({
      name: r.student_name.split(' ')[0], // First name only
      amount: Math.abs(parseFloat(r.overall_amount)),
      days: r.days_until_due ?? 0,
    }));
  }, [topReminders]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Due Payment Reminders</CardTitle>
        <CardDescription>Top 5 students with upcoming due dates</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {reminders.filter(r => r.fee_status === 'DUE').length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <AlertCircle className="h-12 w-12 text-green-500/50 mb-3" />
            <p className="text-sm text-muted-foreground">All payments are up to date!</p>
          </div>
        ) : (
          <>
            {/* Chart */}
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip 
                  formatter={(value: any) => `₹${value}`}
                  contentStyle={{ backgroundColor: 'rgba(0, 0, 0, 0.8)', border: 'none', borderRadius: '8px' }}
                />
                <Bar dataKey="amount" fill="#ef4444" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>

            {/* List */}
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {topReminders.map((reminder) => (
                <div
                  key={reminder.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium truncate">{reminder.student_name}</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                      <Calendar className="h-3 w-3" />
                      {reminder.days_until_due === 0 ? (
                        <span className="text-red-600 font-semibold">Due Today</span>
                      ) : reminder.days_until_due && reminder.days_until_due < 0 ? (
                        <span className="text-red-600 font-semibold">{Math.abs(reminder.days_until_due)} days overdue</span>
                      ) : (
                        <span>Due in {reminder.days_until_due} days</span>
                      )}
                    </p>
                  </div>
                  <div className="text-right ml-2">
                    <p className="text-sm font-semibold text-red-600">
                      ₹{Math.abs(parseFloat(reminder.overall_amount)).toFixed(0)}
                    </p>
                    <Badge 
                      variant="outline" 
                      className="mt-1 text-xs"
                    >
                      {reminder.fee_status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
