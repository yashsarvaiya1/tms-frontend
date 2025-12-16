"use client";

import { useForm, useFieldArray } from 'react-hook-form';
import { useCreateStudent, useUpdateStudent } from '@/hooks/useStudents';
import { useBatches } from '@/hooks/useBatches';
import { Student, Contact } from '@/models/student';
import { MEDIUM_OPTIONS } from '@/models/fee';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Trash2 } from 'lucide-react';

interface StudentFormProps {
  student: Student | null;
  onSuccess: () => void;
}

interface StudentFormData {
  name: string;
  medium: 'HINDI' | 'GUJARATI' | 'ENGLISH';
  standard: string;
  contacts: Contact[];
}

export default function StudentForm({ student, onSuccess }: StudentFormProps) {
  const createMutation = useCreateStudent();
  const updateMutation = useUpdateStudent();
  
  const { register, handleSubmit, control, setValue, watch, formState: { errors } } = useForm<StudentFormData>({
    defaultValues: student ? {
      name: student.name,
      medium: student.medium,
      standard: student.standard,
      contacts: student.contacts.length > 0 ? student.contacts : [{ name: '', number: '' }],
    } : {
      contacts: [{ name: '', number: '' }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'contacts',
  });

  const medium = watch('medium');

  const onSubmit = (data: StudentFormData) => {
    if (student) {
      updateMutation.mutate({ id: student.id, dto: data }, { onSuccess });
    } else {
      createMutation.mutate(data, { onSuccess });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          placeholder="Enter student name"
          {...register('name', { required: 'Name is required' })}
        />
        {errors.name && (
          <p className="text-sm text-destructive">{errors.name.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
      </div>

      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <Label>Contacts</Label>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => append({ name: '', number: '' })}
          >
            <Plus className="h-4 w-4 mr-1" />
            Add
          </Button>
        </div>
        
        <div className="space-y-3">
          {fields.map((field, index) => (
            <div key={field.id} className="space-y-2 p-3 bg-muted rounded-lg">
              <div className="flex justify-between items-center">
                <Label className="text-xs text-muted-foreground">Contact {index + 1}</Label>
                {fields.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={() => remove(index)}
                  >
                    <Trash2 className="h-3 w-3 text-destructive" />
                  </Button>
                )}
              </div>
              <Input
                placeholder="Contact name"
                {...register(`contacts.${index}.name` as const)}
              />
              <Input
                placeholder="Phone number"
                type="tel"
                {...register(`contacts.${index}.number` as const)}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button 
          type="submit" 
          disabled={createMutation.isPending || updateMutation.isPending}
          className="w-full sm:w-auto"
        >
          {student ? 'Update' : 'Create'} Student
        </Button>
      </div>
    </form>
  );
}
