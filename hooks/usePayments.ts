import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { paymentService } from '@/services/paymentService';
import { ProcessPaymentDto } from '@/models/payment';
import { toast } from 'sonner';

export const usePayments = (params?: { active_student?: string; search?: string; ordering?: string }) => {
  return useQuery({
    queryKey: ['payments', params],
    queryFn: () => paymentService.getAll(params),
  });
};

export const usePayment = (id: string) => {
  return useQuery({
    queryKey: ['payment', id],
    queryFn: () => paymentService.getById(id),
    enabled: !!id,
  });
};

export const useProcessPayment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dto: ProcessPaymentDto) => paymentService.processPayment(dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payments'] });
      queryClient.invalidateQueries({ queryKey: ['activeStudents'] });
      toast.success('Payment processed successfully!');
    },
    onError: () => {
      toast.error('Failed to process payment');
    },
  });
};
