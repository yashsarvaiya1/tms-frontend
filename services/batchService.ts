import axiosInstance from '@/lib/axios';
import { Batch, CreateBatchDto, UpdateBatchDto } from '@/models/batch';

export const batchService = {
  getAll: async (params?: { search?: string; is_active?: boolean; ordering?: string }) => {
    const { data } = await axiosInstance.get<{ results: Batch[]; count: number }>('/batches/', { params });
    return data;
  },

  getById: async (id: string) => {
    const { data } = await axiosInstance.get<Batch>(`/batches/${id}/`);
    return data;
  },

  create: async (dto: CreateBatchDto) => {
    const { data } = await axiosInstance.post<Batch>('/batches/', dto);
    return data;
  },

  update: async (id: string, dto: UpdateBatchDto) => {
    const { data } = await axiosInstance.patch<Batch>(`/batches/${id}/`, dto);
    return data;
  },

  delete: async (id: string) => {
    await axiosInstance.delete(`/batches/${id}/`);
  },
};
