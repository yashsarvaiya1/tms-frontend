"use client";

import { useState, useMemo } from 'react';
import StatsCard from './StatsCard';
import RecentPayments from './RecentPayments';
import DueRemindersMetrics from './DueRemindersMetrics';
import CollectionChart from './CollectionChart';
import { useActiveStudents, useDueReminders } from '@/hooks/useActiveStudents';
import { useBatches } from '@/hooks/useBatches';
import { usePayments } from '@/hooks/usePayments';
import { DollarSign, Users, UserCheck, TrendingUp, TrendingDown, Calendar, AlertCircle } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function DashboardComponent() {
  const [selectedBatchId, setSelectedBatchId] = useState<string>('all');

  // Fetch batches for filter
  const { data: batchesData } = useBatches();

  // Fetch data with batch filter
  const getParams = () => {
    const params: any = { is_active: true };
    if (selectedBatchId && selectedBatchId !== 'all') {
      params.batch = selectedBatchId;
    }
    return params;
  };

  const { data: activeStudentsData, isLoading: loadingActive } = useActiveStudents(getParams());
  const { data: allStudentsData } = useActiveStudents();
  const { data: paymentsData, isLoading: loadingPayments } = usePayments({ ordering: '-created_at' });
  const { data: dueRemindersData } = useDueReminders(selectedBatchId !== 'all' ? selectedBatchId : undefined);

  // Calculate insights
  const insights = useMemo(() => {
    if (!activeStudentsData?.results || !paymentsData?.results) return null;

    const activeStudents = activeStudentsData.results;
    const allStudents = allStudentsData?.results || [];
    const payments = paymentsData.results;

    // Status breakdown
    const dueStudents = activeStudents.filter(s => s.fee_status === 'DUE');
    const completedStudents = activeStudents.filter(s => s.fee_status === 'COMPLETED');
    const inactiveStudents = allStudents.filter(s => !s.is_active);

    // Financial calculations
    const totalDues = dueStudents.reduce((sum, s) => sum + Math.abs(parseFloat(s.overall_amount)), 0);
    const totalAdvance = activeStudents
      .filter(s => parseFloat(s.overall_amount) > 0)
      .reduce((sum, s) => sum + parseFloat(s.overall_amount), 0);
    const monthlyExpected = activeStudents.reduce((sum, s) => sum + parseFloat(s.fee_amount), 0);

    // Payment insights (last 30 days)
    const today = new Date();
    const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
    const recentPayments = payments.filter(p => new Date(p.created_at) >= thirtyDaysAgo);
    
    // Calculate total from transactions
    const monthlyCollection = recentPayments.reduce((sum, p) => {
      const paymentTotal = p.transactions.reduce((tSum, t) => tSum + parseFloat(t.amount), 0);
      return sum + paymentTotal;
    }, 0);

    // Collection rate
    const collectionRate = monthlyExpected > 0 ? (monthlyCollection / monthlyExpected) * 100 : 0;

    return {
      activeStudents: activeStudents.length,
      dueStudents: dueStudents.length,
      completedStudents: completedStudents.length,
      inactiveStudents: inactiveStudents.length,
      totalDues,
      totalAdvance,
      monthlyExpected,
      monthlyCollection,
      collectionRate,
      recentPayments: recentPayments.length,
    };
  }, [activeStudentsData, allStudentsData, paymentsData]);

  if (loadingActive || loadingPayments) {
    return (
      <div className="space-y-4 sm:space-y-6">
        <h1 className="text-2xl sm:text-3xl font-bold">Dashboard</h1>
        <div className="grid gap-3 sm:gap-4 grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-28 sm:h-32" />
          ))}
        </div>
      </div>
    );
  }

  if (!insights) return null;

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header with Batch Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Overview of your tuition management</p>
        </div>
        
        <Select value={selectedBatchId} onValueChange={setSelectedBatchId}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Batches</SelectItem>
            {batchesData?.results.map((batch) => (
              <SelectItem key={batch.id} value={batch.id}>
                {batch.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Primary Stats - 2x2 on mobile, 4 columns on desktop */}
      <div className="grid gap-3 sm:gap-4 grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Active Students"
          value={insights.activeStudents}
          icon={Users}
          description="Currently enrolled"
        />
        <StatsCard
          title="Due Payments"
          value={insights.dueStudents}
          icon={AlertCircle}
          description={`₹${insights.totalDues.toFixed(0)} pending`}
          variant="warning"
        />
        <StatsCard
          title="Paid Up"
          value={insights.completedStudents}
          icon={TrendingUp}
          description="No dues"
          variant="success"
        />
        <StatsCard
          title="Monthly Expected"
          value={`₹${insights.monthlyExpected.toFixed(0)}`}
          icon={DollarSign}
          description={`${insights.activeStudents} students`}
        />
      </div>

      {/* Financial Summary - Stack on mobile */}
      <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="text-xs sm:text-sm">Monthly Collection (30 days)</CardDescription>
            <CardTitle className="text-2xl sm:text-3xl">₹{insights.monthlyCollection.toFixed(0)}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>{insights.recentPayments} payments</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="text-xs sm:text-sm">Collection Rate</CardDescription>
            <CardTitle className="text-2xl sm:text-3xl">{insights.collectionRate.toFixed(0)}%</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs sm:text-sm text-muted-foreground">
              {insights.collectionRate >= 80 ? (
                <span className="text-green-600 flex items-center gap-1">
                  <TrendingUp className="h-4 w-4" />
                  Excellent collection
                </span>
              ) : (
                <span className="text-orange-600 flex items-center gap-1">
                  <TrendingDown className="h-4 w-4" />
                  Needs improvement
                </span>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="sm:col-span-2 lg:col-span-1">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs sm:text-sm">Advance Payments</CardDescription>
            <CardTitle className="text-2xl sm:text-3xl text-green-600">₹{insights.totalAdvance.toFixed(0)}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs sm:text-sm text-muted-foreground">
              Credit balance from students
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid gap-3 sm:gap-4 grid-cols-1 lg:grid-cols-2">
        <CollectionChart selectedBatchId={selectedBatchId} />
        <DueRemindersMetrics reminders={dueRemindersData || []} />
      </div>

      {/* Quick Stats - 2x2 grid on mobile */}
      <div className="grid gap-3 sm:gap-4 grid-cols-2 sm:grid-cols-4">
        <Card className="bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs text-blue-700 dark:text-blue-300">Avg Fee/Student</CardDescription>
            <CardTitle className="text-lg sm:text-xl text-blue-900 dark:text-blue-100">
              ₹{insights.activeStudents > 0 ? (insights.monthlyExpected / insights.activeStudents).toFixed(0) : 0}
            </CardTitle>
          </CardHeader>
        </Card>

        <Card className="bg-orange-50 dark:bg-orange-950 border-orange-200 dark:border-orange-800">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs text-orange-700 dark:text-orange-300">Inactive Students</CardDescription>
            <CardTitle className="text-lg sm:text-xl text-orange-900 dark:text-orange-100">
              {insights.inactiveStudents}
            </CardTitle>
          </CardHeader>
        </Card>

        <Card className="bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs text-green-700 dark:text-green-300">Completed %</CardDescription>
            <CardTitle className="text-lg sm:text-xl text-green-900 dark:text-green-100">
              {insights.activeStudents > 0 ? ((insights.completedStudents / insights.activeStudents) * 100).toFixed(0) : 0}%
            </CardTitle>
          </CardHeader>
        </Card>

        <Card className="bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs text-red-700 dark:text-red-300">Avg Due/Student</CardDescription>
            <CardTitle className="text-lg sm:text-xl text-red-900 dark:text-red-100">
              ₹{insights.dueStudents > 0 ? (insights.totalDues / insights.dueStudents).toFixed(0) : 0}
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      {/* Recent Payments */}
      <RecentPayments payments={paymentsData?.results.slice(0, 10) || []} />
    </div>
  );
}
