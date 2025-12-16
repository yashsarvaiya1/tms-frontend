import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { feeService } from '@/services/feeService';
import { CreateFeeDto, UpdateFeeDto } from '@/models/fee';
import { toast } from 'sonner';

export const useFees = (params?: { medium?: string; standard?: string; search?: string; ordering?: string }) => {
  return useQuery({
    queryKey: ['fees', params],
    queryFn: () => feeService.getAll(params),
  });
};

export const useFee = (id: string) => {
  return useQuery({
    queryKey: ['fee', id],
    queryFn: () => feeService.getById(id),
    enabled: !!id,
  });
};

export const useCreateFee = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dto: CreateFeeDto) => feeService.create(dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['fees'] });
      toast.success('Fee created successfully!');
    },
    onError: () => {
      toast.error('Failed to create fee');
    },
  });
};

export const useUpdateFee = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: UpdateFeeDto }) => feeService.update(id, dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['fees'] });
      toast.success('Fee updated successfully!');
    },
    onError: () => {
      toast.error('Failed to update fee');
    },
  });
};

export const useDeleteFee = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => feeService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['fees'] });
      toast.success('Fee deleted successfully!');
    },
    onError: () => {
      toast.error('Failed to delete fee');
    },
  });
};
