"use client";

import { useForm } from 'react-hook-form';
import { useEffect } from 'react';
import { useCreateActiveStudent, useUpdateActiveStudent } from '@/hooks/useActiveStudents';
import { useStudents } from '@/hooks/useStudents';
import { useFees } from '@/hooks/useFees';
import { useActiveStudents } from '@/hooks/useActiveStudents';
import { useBatches } from '@/hooks/useBatches';
import { ActiveStudent } from '@/models/activeStudent';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

interface ActiveStudentFormProps {
  activeStudent?: ActiveStudent | null;
  reactivatingStudent?: ActiveStudent | null;
  onSuccess: () => void;
}

interface ActiveStudentFormData {
  student_id?: string;
  batch_id?: string;
  joining_date: string;
  fee_amount?: string;
  overall_amount?: string;
  fee_status?: 'DUE' | 'COMPLETED';
}

export default function ActiveStudentForm({ 
  activeStudent, 
  reactivatingStudent, 
  onSuccess 
}: ActiveStudentFormProps) {
  const createMutation = useCreateActiveStudent();
  const updateMutation = useUpdateActiveStudent();
  const { data: studentsData } = useStudents();
  const { data: feesData } = useFees();
  const { data: activeStudentsData } = useActiveStudents();
  const { data: batchesData } = useBatches();
  
  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<ActiveStudentFormData>({
    defaultValues: activeStudent ? {
      batch_id: activeStudent.batch || undefined,
      joining_date: activeStudent.joining_date,
      fee_amount: activeStudent.fee_amount,
      overall_amount: activeStudent.overall_amount,
      fee_status: activeStudent.fee_status,
    } : {
      joining_date: new Date().toISOString().split('T')[0],
      student_id: reactivatingStudent?.student || undefined,
      batch_id: reactivatingStudent?.batch || undefined,
    },
  });

  const studentId = watch('student_id');
  const batchId = watch('batch_id');
  const feeAmount = watch('fee_amount');
  const overallAmount = watch('overall_amount');

  // Find if selected student has existing enrollment (for reactivation)
  const existingEnrollment = activeStudentsData?.results.find(
    (enrollment) => enrollment.student === studentId
  );
  const isReactivation = !!existingEnrollment && !existingEnrollment.is_active;

  // Auto-fetch and populate fee_amount when student is selected
  useEffect(() => {
    if (studentId && studentsData && feesData) {
      const selectedStudent = studentsData.results.find(s => s.id === studentId);
      if (selectedStudent) {
        const matchingFee = feesData.results.find(
          f => f.medium === selectedStudent.medium && f.standard === selectedStudent.standard
        );
        
        if (matchingFee) {
          setValue('fee_amount', matchingFee.amount);
        }
      }
    }
  }, [studentId, studentsData, feesData, setValue]);

  // Auto-calculate overall_amount
  useEffect(() => {
    if (feeAmount && !activeStudent) {
      const feeAmountNum = parseFloat(feeAmount);
      
      if (isReactivation && existingEnrollment) {
        const oldAmount = parseFloat(existingEnrollment.overall_amount);
        const newAmount = oldAmount - feeAmountNum;
        setValue('overall_amount', newAmount.toString());
      } else {
        setValue('overall_amount', (-Math.abs(feeAmountNum)).toString());
      }
    }
  }, [feeAmount, isReactivation, existingEnrollment, activeStudent, setValue]);

  const onSubmit = (data: ActiveStudentFormData) => {
    if (activeStudent) {
      // ✅ EDIT MODE - Send 'batch' not 'batch_id'
      const updateData: any = {
        joining_date: data.joining_date,
        fee_amount: data.fee_amount,
        overall_amount: data.overall_amount,
        fee_status: data.fee_status,
      };

      // Handle batch update - DRF expects 'batch' field
      if (data.batch_id && data.batch_id !== 'no-batch') {
        updateData.batch = data.batch_id; // ✅ CHANGED: batch instead of batch_id
      } else {
        updateData.batch = null; // ✅ CHANGED: batch instead of batch_id
      }

      updateMutation.mutate({ 
        id: activeStudent.id, 
        dto: updateData
      }, { onSuccess });
    } else {
      // CREATE MODE - Uses custom endpoint that expects batch_id
      const submitData: any = {
        student_id: data.student_id!,
        joining_date: data.joining_date,
        fee_amount: data.fee_amount,
        overall_amount: data.overall_amount,
      };

      // Only add batch_id if it's not empty
      if (data.batch_id && data.batch_id !== 'no-batch') {
        submitData.batch_id = data.batch_id;
      }

      createMutation.mutate(submitData, { onSuccess });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Student Info Banner (for editing) */}
      {activeStudent && (
        <div className="p-3 bg-muted rounded-lg">
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm font-semibold">{activeStudent.student_name}</span>
            <Badge variant={activeStudent.is_active ? 'default' : 'outline'}>
              {activeStudent.is_active ? 'Active' : 'Inactive'}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            Current Batch: {activeStudent.batch_name || 'No batch assigned'}
          </p>
        </div>
      )}

      {/* Student Selection (for creating new) */}
      {!activeStudent && (
        <div className="space-y-2">
          <Label htmlFor="student_id">Student</Label>
          <Select
            value={studentId || ''}
            onValueChange={(value) => setValue('student_id', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select student" />
            </SelectTrigger>
            <SelectContent>
              {studentsData?.results && studentsData.results.length > 0 ? (
                studentsData.results.map((student) => (
                  <SelectItem key={student.id} value={student.id}>
                    <div className="flex items-center gap-2">
                      <span>{student.name} - {student.medium} {student.standard}</span>
                      {student.is_currently_active ? (
                        <Badge variant="outline" className="text-xs bg-green-50 dark:bg-green-950">Active</Badge>
                      ) : (
                        activeStudentsData?.results.find(e => e.student === student.id && !e.is_active) && (
                          <Badge variant="outline" className="text-xs bg-orange-50 dark:bg-orange-950">Inactive</Badge>
                        )
                      )}
                    </div>
                  </SelectItem>
                ))
              ) : (
                <SelectItem value="no-students" disabled>
                  No students available
                </SelectItem>
              )}
            </SelectContent>
          </Select>
          {isReactivation && existingEnrollment && (
            <div className="p-3 bg-orange-50 dark:bg-orange-950 rounded-md border border-orange-200 dark:border-orange-800">
              <p className="text-xs font-semibold text-orange-900 dark:text-orange-300">🔄 Reactivation</p>
              <p className="text-xs text-orange-700 dark:text-orange-400 mt-1">Previous: ₹{parseFloat(existingEnrollment.overall_amount).toFixed(0)}</p>
            </div>
          )}
        </div>
      )}

      {/* Batch Selection - Available for both create and edit */}
      <div className="space-y-2">
        <Label htmlFor="batch_id">Batch (Optional)</Label>
        <Select
          value={batchId || 'no-batch'}
          onValueChange={(value) => {
            if (value === 'no-batch') {
              setValue('batch_id', undefined);
            } else {
              setValue('batch_id', value);
            }
          }}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select batch" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="no-batch">No Batch</SelectItem>
            {batchesData?.results && batchesData.results.length > 0 ? (
              batchesData.results.map((batch) => (
                <SelectItem key={batch.id} value={batch.id}>
                  {batch.name}
                </SelectItem>
              ))
            ) : (
              <SelectItem value="no-batches-available" disabled>
                No batches available
              </SelectItem>
            )}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="joining_date">
          {isReactivation ? 'Rejoining Date' : 'Joining Date'}
        </Label>
        <Input
          id="joining_date"
          type="date"
          {...register('joining_date', { required: 'Date is required' })}
        />
        {errors.joining_date && (
          <p className="text-sm text-destructive">{errors.joining_date.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="fee_amount">Monthly Fee (₹)</Label>
        <Input
          id="fee_amount"
          type="number"
          step="0.01"
          placeholder="Auto-filled"
          {...register('fee_amount', { required: 'Fee amount is required' })}
        />
        {errors.fee_amount && (
          <p className="text-sm text-destructive">{errors.fee_amount.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="overall_amount" className="flex items-center gap-2">
          Balance (₹)
          {isReactivation && <Badge variant="outline" className="text-xs">Reactivation</Badge>}
        </Label>
        <Input
          id="overall_amount"
          type="number"
          step="0.01"
          placeholder="Auto-calculated"
          {...register('overall_amount', { required: 'Balance is required' })}
        />
        {errors.overall_amount && (
          <p className="text-sm text-destructive">{errors.overall_amount.message}</p>
        )}
        <p className="text-xs text-muted-foreground">
          {isReactivation && existingEnrollment
            ? `Previous (₹${parseFloat(existingEnrollment.overall_amount).toFixed(0)}) - Fee (₹${feeAmount || 0})`
            : `Negative = Student owes | Positive = Advance paid`}
        </p>
      </div>

      {activeStudent && (
        <div className="space-y-2">
          <Label htmlFor="fee_status">Fee Status</Label>
          <Select
            value={watch('fee_status') || ''}
            onValueChange={(value) => setValue('fee_status', value as any)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="DUE">Due</SelectItem>
              <SelectItem value="COMPLETED">Completed</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      {feeAmount && overallAmount && !activeStudent && (
        <div className={`p-3 rounded-md border ${isReactivation ? 'bg-orange-50 dark:bg-orange-950 border-orange-200 dark:border-orange-800' : 'bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800'}`}>
          <p className={`text-xs font-semibold mb-1 ${isReactivation ? 'text-orange-900 dark:text-orange-300' : 'text-blue-900 dark:text-blue-300'}`}>
            {isReactivation ? 'Reactivation Preview' : 'Enrollment Preview'}
          </p>
          <div className="text-xs space-y-0.5">
            <p>Fee: ₹{feeAmount}/month</p>
            {isReactivation && existingEnrollment && (
              <p>Previous: ₹{parseFloat(existingEnrollment.overall_amount).toFixed(0)}</p>
            )}
            <p className={parseFloat(overallAmount) < 0 ? 'text-red-600 dark:text-red-400 font-medium' : 'text-green-600 dark:text-green-400 font-medium'}>
              New: ₹{parseFloat(overallAmount).toFixed(0)}
              {parseFloat(overallAmount) < 0 && ` (${Math.abs(parseFloat(overallAmount) / parseFloat(feeAmount)).toFixed(1)} months)`}
            </p>
          </div>
        </div>
      )}

      <div className="flex justify-end">
        <Button 
          type="submit" 
          disabled={createMutation.isPending || updateMutation.isPending}
          className="w-full sm:w-auto"
        >
          {createMutation.isPending || updateMutation.isPending 
            ? 'Saving...' 
            : activeStudent 
              ? 'Update Enrollment' 
              : isReactivation 
                ? 'Reactivate Student' 
                : 'Enroll Student'}
        </Button>
      </div>
    </form>
  );
}
