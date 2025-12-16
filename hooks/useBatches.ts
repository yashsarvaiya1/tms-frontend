import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { batchService } from '@/services/batchService';
import { CreateBatchDto, UpdateBatchDto } from '@/models/batch';
import { toast } from 'sonner';

export const useBatches = (params?: { search?: string; is_active?: boolean; ordering?: string }) => {
  return useQuery({
    queryKey: ['batches', params],
    queryFn: () => batchService.getAll(params),
  });
};

export const useBatch = (id: string) => {
  return useQuery({
    queryKey: ['batch', id],
    queryFn: () => batchService.getById(id),
    enabled: !!id,
  });
};

export const useCreateBatch = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dto: CreateBatchDto) => batchService.create(dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['batches'] });
      toast.success('Batch created successfully!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.name?.[0] || 'Failed to create batch');
    },
  });
};

export const useUpdateBatch = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: UpdateBatchDto }) => batchService.update(id, dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['batches'] });
      queryClient.invalidateQueries({ queryKey: ['activeStudents'] });
      queryClient.invalidateQueries({ queryKey: ['students'] });
      toast.success('Batch updated successfully!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.name?.[0] || 'Failed to update batch');
    },
  });
};

export const useDeleteBatch = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => batchService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['batches'] });
      queryClient.invalidateQueries({ queryKey: ['activeStudents'] });
      queryClient.invalidateQueries({ queryKey: ['students'] });
      toast.success('Batch deleted successfully!');
    },
    onError: () => {
      toast.error('Failed to delete batch');
    },
  });
};
