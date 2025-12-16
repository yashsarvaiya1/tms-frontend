"use client";

import { useState, useMemo } from 'react';
import { useActiveStudents, useUpdateActiveStudent, useDeleteActiveStudent } from '@/hooks/useActiveStudents';
import { useBatches } from '@/hooks/useBatches';
import { useActiveStudentStore } from '@/stores/activeStudentStore';
import ActiveStudentTable from './ActiveStudentTable';
import ActiveStudentForm from './ActiveStudentForm';
import PaymentForm from './PaymentForm';
import { Button } from '@/components/ui/button';
import { Plus, Search, UserCheck, AlertCircle, TrendingUp } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardHeader, CardDescription, CardTitle } from '@/components/ui/card';

export default function ActiveStudentsComponent() {
  const [search, setSearch] = useState('');
  const [feeStatus, setFeeStatus] = useState<string>('all');
  const [activeTab, setActiveTab] = useState('all');
  const [selectedBatchId, setSelectedBatchId] = useState<string>('all');
  const [reactivatingStudent, setReactivatingStudent] = useState<any>(null);

  const { data: batchesData } = useBatches();
  
  const getParams = () => {
    const params: any = { 
      search: search || undefined,
      ordering: '-joining_date'
    };
    
    if (activeTab === 'active') {
      params.is_active = true;
    } else if (activeTab === 'inactive') {
      params.is_active = false;
    }
    
    if (feeStatus !== 'all') {
      params.fee_status = feeStatus;
    }

    if (selectedBatchId !== 'all') {
      params.batch = selectedBatchId;
    }
    
    return params;
  };

  const { data, isLoading } = useActiveStudents(getParams());
  
  const updateMutation = useUpdateActiveStudent();
  const deleteMutation = useDeleteActiveStudent();
  const { 
    isDialogOpen, 
    setIsDialogOpen, 
    selectedActiveStudent, 
    setSelectedActiveStudent,
    isPaymentDialogOpen,
    setIsPaymentDialogOpen
  } = useActiveStudentStore();

  // Calculate stats
  const stats = useMemo(() => {
    if (!data?.results) return null;
    const students = data.results;
    const active = students.filter(s => s.is_active);
    const due = active.filter(s => s.fee_status === 'DUE');
    const completed = active.filter(s => s.fee_status === 'COMPLETED');
    const totalDues = due.reduce((sum, s) => sum + Math.abs(parseFloat(s.overall_amount)), 0);

    return { total: active.length, due: due.length, completed: completed.length, totalDues };
  }, [data]);

  const handleDelete = (id: string) => {
    const confirmed = confirm(
      '⚠️ WARNING: Deleting this enrollment will:\n\n' +
      '• Permanently remove the student from active list\n' +
      '• All transaction history will be preserved\n' +
      '• This action CANNOT be undone\n\n' +
      '💡 RECOMMENDED: Use the power button (⚡) to make student inactive instead.\n\n' +
      'Are you absolutely sure you want to DELETE?'
    );
    
    if (confirmed) {
      deleteMutation.mutate(id);
    }
  };

  const handleEdit = (activeStudent: any) => {
    setSelectedActiveStudent(activeStudent);
    setReactivatingStudent(null);
    setIsDialogOpen(true);
  };

  const handleAdd = () => {
    setSelectedActiveStudent(null);
    setReactivatingStudent(null);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setSelectedActiveStudent(null);
    setReactivatingStudent(null);
  };

  const handlePayment = (activeStudent: any) => {
    setSelectedActiveStudent(activeStudent);
    setIsPaymentDialogOpen(true);
  };

  const handleClosePaymentDialog = () => {
    setIsPaymentDialogOpen(false);
    setSelectedActiveStudent(null);
  };

  const handleToggleActive = (id: string, currentStatus: boolean) => {
    const action = currentStatus ? 'make this student inactive' : 'reactivate this student';
    if (confirm(`Are you sure you want to ${action}?`)) {
      updateMutation.mutate({ 
        id, 
        dto: { is_active: !currentStatus } 
      });
    }
  };

  const handleReactivate = (activeStudent: any) => {
    setReactivatingStudent(activeStudent);
    setSelectedActiveStudent(null);
    setIsDialogOpen(true);
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Active Students</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Manage student enrollments and fees</p>
        </div>
        <Button onClick={handleAdd} className="w-full sm:w-auto">
          <Plus className="mr-2 h-4 w-4" />
          Enroll Student
        </Button>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="grid gap-3 grid-cols-2 sm:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="text-xs flex items-center gap-1">
                <UserCheck className="h-3 w-3" />
                Active
              </CardDescription>
              <CardTitle className="text-xl sm:text-2xl">{stats.total}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="text-xs flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                Due
              </CardDescription>
              <CardTitle className="text-xl sm:text-2xl text-red-600">{stats.due}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="text-xs flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                Completed
              </CardDescription>
              <CardTitle className="text-xl sm:text-2xl text-green-600">{stats.completed}</CardTitle>
            </CardHeader>
          </Card>
          <Card className="col-span-2 sm:col-span-1">
            <CardHeader className="pb-2">
              <CardDescription className="text-xs">Total Dues</CardDescription>
              <CardTitle className="text-xl sm:text-2xl text-red-600">₹{stats.totalDues.toFixed(0)}</CardTitle>
            </CardHeader>
          </Card>
        </div>
      )}

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="inactive">Inactive</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by student name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          {/* Fee Status Filter */}
          <Select value={feeStatus} onValueChange={setFeeStatus}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="DUE">Due</SelectItem>
              <SelectItem value="COMPLETED">Completed</SelectItem>
            </SelectContent>
          </Select>

          {/* Batch Filter */}
          <Select value={selectedBatchId} onValueChange={setSelectedBatchId}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="All Batches" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Batches</SelectItem>
              {batchesData?.results && batchesData.results.length > 0 ? (
                batchesData.results.map((batch) => (
                  <SelectItem key={batch.id} value={batch.id}>
                    {batch.name}
                  </SelectItem>
                ))
              ) : (
                <SelectItem value="no-batches" disabled>
                  No batches available
                </SelectItem>
              )}
            </SelectContent>
          </Select>
        </div>
      </div>

      <ActiveStudentTable
        activeStudents={data?.results || []}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onPayment={handlePayment}
        onToggleActive={handleToggleActive}
        onReactivate={handleReactivate}
      />

      <Dialog open={isDialogOpen} onOpenChange={handleCloseDialog}>
        <DialogContent className="max-w-[95vw] sm:max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {selectedActiveStudent 
                ? 'Edit Enrollment' 
                : reactivatingStudent 
                  ? 'Reactivate Student'
                  : 'Enroll Student'}
            </DialogTitle>
          </DialogHeader>
          <ActiveStudentForm 
            activeStudent={selectedActiveStudent} 
            reactivatingStudent={reactivatingStudent}
            onSuccess={handleCloseDialog} 
          />
        </DialogContent>
      </Dialog>

      <Dialog open={isPaymentDialogOpen} onOpenChange={handleClosePaymentDialog}>
        <DialogContent className="max-w-[95vw] sm:max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Process Payment</DialogTitle>
          </DialogHeader>
          {selectedActiveStudent && (
            <PaymentForm 
              activeStudent={selectedActiveStudent}
              onSuccess={handleClosePaymentDialog}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
