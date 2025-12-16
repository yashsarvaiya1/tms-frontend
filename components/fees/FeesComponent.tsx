"use client";

import { useState } from 'react';
import { useFees, useDeleteFee } from '@/hooks/useFees';
import { useFeeStore } from '@/stores/feeStore';
import FeeTable from './FeeTable';
import FeeForm from './FeeForm';
import { Button } from '@/components/ui/button';
import { Plus, Search, Grid3x3, Table2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MEDIUM_OPTIONS } from '@/models/fee';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';

export default function FeesComponent() {
  const [search, setSearch] = useState('');
  const [medium, setMedium] = useState<string>('');
  const [viewMode, setViewMode] = useState<'card' | 'table'>('card');
  
  const { data, isLoading } = useFees({ 
    search: search || undefined, 
    medium: medium || undefined,
    ordering: 'medium,order'
  });
  
  const deleteMutation = useDeleteFee();
  const { isDialogOpen, setIsDialogOpen, selectedFee, setSelectedFee } = useFeeStore();

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this fee?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleEdit = (fee: any) => {
    setSelectedFee(fee);
    setIsDialogOpen(true);
  };

  const handleAdd = () => {
    setSelectedFee(null);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setSelectedFee(null);
  };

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
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Fee Management</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Manage tuition fees by medium and standard</p>
        </div>
        <Button onClick={handleAdd} className="w-full sm:w-auto">
          <Plus className="mr-2 h-4 w-4" />
          Add Fee
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by standard..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-3">
          <Select value={medium} onValueChange={setMedium}>
            <SelectTrigger className="flex-1 sm:w-[180px]">
              <SelectValue placeholder="Filter by medium" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Mediums</SelectItem>
              {MEDIUM_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* View Toggle - Desktop only */}
          <div className="hidden md:flex gap-1 border rounded-lg p-1">
            <Button
              variant={viewMode === 'card' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => setViewMode('card')}
              className="h-8 w-8"
            >
              <Grid3x3 className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'table' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => setViewMode('table')}
              className="h-8 w-8"
            >
              <Table2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <FeeTable
        fees={data?.results || []}
        onEdit={handleEdit}
        onDelete={handleDelete}
        viewMode={viewMode}
      />

      <Dialog open={isDialogOpen} onOpenChange={handleCloseDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{selectedFee ? 'Edit Fee' : 'Add New Fee'}</DialogTitle>
          </DialogHeader>
          <FeeForm fee={selectedFee} onSuccess={handleCloseDialog} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
