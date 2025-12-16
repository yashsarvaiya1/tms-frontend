"use client";

import { useForm } from 'react-hook-form';
import { useCreateFee, useUpdateFee } from '@/hooks/useFees';
import { Fee, MEDIUM_OPTIONS } from '@/models/fee';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface FeeFormProps {
  fee: Fee | null;
  onSuccess: () => void;
}

interface FeeFormData {
  medium: 'HINDI' | 'GUJARATI' | 'ENGLISH';
  standard: string;
  order: number;
  amount: string;
}

export default function FeeForm({ fee, onSuccess }: FeeFormProps) {
  const createMutation = useCreateFee();
  const updateMutation = useUpdateFee();
  
  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<FeeFormData>({
    defaultValues: fee ? {
      medium: fee.medium,
      standard: fee.standard,
      order: fee.order,
      amount: fee.amount,
    } : undefined,
  });

  const medium = watch('medium');

  const onSubmit = (data: FeeFormData) => {
    if (fee) {
      updateMutation.mutate({ id: fee.id, dto: data }, { onSuccess });
    } else {
      createMutation.mutate(data, { onSuccess });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="medium">Medium</Label>
        <Select
          value={medium}
          onValueChange={(value) => setValue('medium', value as any)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select medium" />
          </SelectTrigger>
          <SelectContent>
            {MEDIUM_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.medium && (
          <p className="text-sm text-destructive">{errors.medium.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="standard">Standard</Label>
        <Input
          id="standard"
          placeholder="e.g., Std 5"
          {...register('standard', { required: 'Standard is required' })}
        />
        {errors.standard && (
          <p className="text-sm text-destructive">{errors.standard.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="order">Display Order</Label>
        <Input
          id="order"
          type="number"
          placeholder="e.g., 5"
          {...register('order', { 
            required: 'Order is required',
            valueAsNumber: true 
          })}
        />
        <p className="text-xs text-muted-foreground">Lower numbers appear first</p>
        {errors.order && (
          <p className="text-sm text-destructive">{errors.order.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="amount">Amount (₹)</Label>
        <Input
          id="amount"
          type="number"
          step="0.01"
          placeholder="e.g., 400"
          {...register('amount', { required: 'Amount is required' })}
        />
        {errors.amount && (
          <p className="text-sm text-destructive">{errors.amount.message}</p>
        )}
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button 
          type="submit" 
          disabled={createMutation.isPending || updateMutation.isPending}
          className="w-full sm:w-auto"
        >
          {fee ? 'Update' : 'Create'} Fee
        </Button>
      </div>
    </form>
  );
}
