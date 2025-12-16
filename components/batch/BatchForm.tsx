"use client";

import { useForm } from 'react-hook-form';
import { useEffect } from 'react';
import { useCreateBatch, useUpdateBatch } from '@/hooks/useBatches';
import { Batch } from '@/models/batch';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';

interface BatchFormProps {
  batch: Batch | null;
  onSuccess: () => void;
}

interface BatchFormData {
  name: string;
  description: string;
  is_active: boolean;
}

export default function BatchForm({ batch, onSuccess }: BatchFormProps) {
  const createMutation = useCreateBatch();
  const updateMutation = useUpdateBatch();

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<BatchFormData>({
    defaultValues: batch ? {
      name: batch.name,
      description: batch.description || '',
      is_active: batch.is_active,
    } : {
      name: '',
      description: '',
      is_active: true,
    },
  });

  const onSubmit = (data: BatchFormData) => {
    if (batch) {
      updateMutation.mutate(
        { id: batch.id, dto: data },
        { onSuccess }
      );
    } else {
      createMutation.mutate(data, { onSuccess });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Batch Name *</Label>
        <Input
          id="name"
          placeholder="e.g., Morning, Evening, Afternoon"
          {...register('name', { required: 'Batch name is required' })}
        />
        {errors.name && (
          <p className="text-sm text-destructive">{errors.name.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          placeholder="e.g., Morning batch for English medium students"
          rows={3}
          {...register('description')}
        />
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="is_active"
          defaultChecked={batch?.is_active ?? true}
          onCheckedChange={(checked) => setValue('is_active', checked as boolean)}
        />
        <Label htmlFor="is_active" className="font-normal cursor-pointer">
          Active
        </Label>
      </div>

      <div className="flex justify-end">
        <Button
          type="submit"
          disabled={createMutation.isPending || updateMutation.isPending}
        >
          {batch ? 'Update Batch' : 'Create Batch'}
        </Button>
      </div>
    </form>
  );
}
