import axiosInstance from '@/lib/axios';
import { RecordPayment, ProcessPaymentDto } from '@/models/payment';

export const paymentService = {
  getAll: async (params?: { active_student?: string; search?: string; ordering?: string }) => {
    const { data } = await axiosInstance.get<{ results: RecordPayment[]; count: number }>('/payments/', { params });
    return data;
  },

  getById: async (id: string) => {
    const { data } = await axiosInstance.get<RecordPayment>(`/payments/${id}/`);
    return data;
  },

  processPayment: async (dto: ProcessPaymentDto) => {
    const { data } = await axiosInstance.post<RecordPayment>('/payments/process/', dto);
    return data;
  },
};
