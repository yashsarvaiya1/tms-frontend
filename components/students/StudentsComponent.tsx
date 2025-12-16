"use client";

import { useState, useMemo } from 'react';
import { useStudents, useDeleteStudent, useIncrementStandards } from '@/hooks/useStudents';
import { useStudentStore } from '@/stores/studentStore';
import StudentTable from './StudentTable';
import StudentForm from './StudentForm';
import { Button } from '@/components/ui/button';
import { Plus, Search, ArrowUp } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MEDIUM_OPTIONS } from '@/models/fee';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function StudentsComponent() {
  const [search, setSearch] = useState('');
  const [medium, setMedium] = useState<string>('all');
  
  const getParams = () => {
    const params: any = {
      search: search || undefined,
      ordering: 'name'
    };
    
    if (medium !== 'all') {
      params.medium = medium;
    }
    
    return params;
  };

  const { data, isLoading } = useStudents(getParams());
  
  const deleteMutation = useDeleteStudent();
  const incrementMutation = useIncrementStandards();
  const { isDialogOpen, setIsDialogOpen, selectedStudent, setSelectedStudent } = useStudentStore();

  // Calculate stats
  const stats = useMemo(() => {
    if (!data?.results) return null;
    const students = data.results;
    return {
      total: students.length,
      active: students.filter(s => s.is_currently_active).length,
      inactive: students.filter(s => !s.is_currently_active).length,
    };
  }, [data]);

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this student?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleEdit = (student: any) => {
    setSelectedStudent(student);
    setIsDialogOpen(true);
  };

  const handleAdd = () => {
    setSelectedStudent(null);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setSelectedStudent(null);
  };

  const handleIncrementStandards = () => {
    if (confirm('⚠️ This will increment ALL students to the next standard.\n\nExample: Std 5 → Std 6\n\nContinue?')) {
      incrementMutation.mutate();
    }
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
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Student Management</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Manage all students and their details</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <Button 
            variant="outline" 
            onClick={handleIncrementStandards}
            className="w-full sm:w-auto"
            disabled={incrementMutation.isPending}
          >
            <ArrowUp className="mr-2 h-4 w-4" />
            Increment Standards
          </Button>
          <Button onClick={handleAdd} className="w-full sm:w-auto">
            <Plus className="mr-2 h-4 w-4" />
            Add Student
          </Button>
        </div>
      </div>

      {/* Stats */}
      {stats && (
        <div className="grid gap-3 grid-cols-3">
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
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          {/* Medium Filter Only */}
          <Select value={medium} onValueChange={setMedium}>
            <SelectTrigger className="w-full sm:w-48">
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
        </div>
      </div>

      <StudentTable
        students={data?.results || []}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <Dialog open={isDialogOpen} onOpenChange={handleCloseDialog}>
        <DialogContent className="max-w-[95vw] sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedStudent ? 'Edit Student' : 'Add New Student'}</DialogTitle>
          </DialogHeader>
          <StudentForm student={selectedStudent} onSuccess={handleCloseDialog} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
