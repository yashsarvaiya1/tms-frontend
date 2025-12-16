"use client";

import { useState, useMemo } from 'react';
import { useBatches, useDeleteBatch } from '@/hooks/useBatches';
import { useBatchStore } from '@/stores/batchStore';
import BatchTable from './BatchTable';
import BatchForm from './BatchForm';
import { Button } from '@/components/ui/button';
import { Plus, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BATCH_SORT_OPTIONS } from '@/models/batch';

export default function BatchComponent() {
  const [search, setSearch] = useState('');
  const [ordering, setOrdering] = useState('-created_at');
  const [showActive, setShowActive] = useState<string>('all');

  const getParams = () => {
    const params: any = {
      search: search || undefined,
      ordering: ordering,
    };

    if (showActive === 'active') {
      params.is_active = true;
    } else if (showActive === 'inactive') {
      params.is_active = false;
    }

    return params;
  };

  const { data, isLoading } = useBatches(getParams());
  const deleteMutation = useDeleteBatch();
  const {
    isDialogOpen,
    setIsDialogOpen,
    selectedBatch,
    setSelectedBatch,
  } = useBatchStore();

  // Calculate stats
  const stats = useMemo(() => {
    if (!data?.results) return null;
    const batches = data.results;
    const active = batches.filter(b => b.is_active).length;
    const inactive = batches.filter(b => !b.is_active).length;
    return { total: batches.length, active, inactive };
  }, [data]);

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this batch?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleEdit = (batch: any) => {
    setSelectedBatch(batch);
    setIsDialogOpen(true);
  };

  const handleAdd = () => {
    setSelectedBatch(null);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setSelectedBatch(null);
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
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Batches</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Manage student batches (Morning, Evening, etc.)</p>
        </div>
        <Button onClick={handleAdd} className="w-full sm:w-auto">
          <Plus className="mr-2 h-4 w-4" />
          New Batch
        </Button>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="grid gap-3 grid-cols-3 sm:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="text-xs">Total</CardDescription>
              <CardTitle className="text-xl sm:text-2xl">{stats.total}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="text-xs">Active</CardDescription>
              <CardTitle className="text-xl sm:text-2xl text-green-600">{stats.active}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="text-xs">Inactive</CardDescription>
              <CardTitle className="text-xl sm:text-2xl text-gray-600">{stats.inactive}</CardTitle>
            </CardHeader>
          </Card>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by batch name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        <Select value={showActive} onValueChange={setShowActive}>
          <SelectTrigger className="w-full sm:w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active Only</SelectItem>
            <SelectItem value="inactive">Inactive Only</SelectItem>
          </SelectContent>
        </Select>

        <Select value={ordering} onValueChange={setOrdering}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {BATCH_SORT_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <BatchTable
        batches={data?.results || []}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <Dialog open={isDialogOpen} onOpenChange={handleCloseDialog}>
        <DialogContent className="max-w-[95vw] sm:max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {selectedBatch ? 'Edit Batch' : 'Create New Batch'}
            </DialogTitle>
          </DialogHeader>
          <BatchForm
            batch={selectedBatch}
            onSuccess={handleCloseDialog}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
