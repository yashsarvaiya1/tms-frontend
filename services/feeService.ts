import axiosInstance from '@/lib/axios';
import { Fee, CreateFeeDto, UpdateFeeDto } from '@/models/fee';

export const feeService = {
  getAll: async (params?: { medium?: string; standard?: string; search?: string; ordering?: string }) => {
    const { data } = await axiosInstance.get<{ results: Fee[]; count: number }>('/fees/', { params });
    return data;
  },

  getById: async (id: string) => {
    const { data } = await axiosInstance.get<Fee>(`/fees/${id}/`);
    return data;
  },

  create: async (dto: CreateFeeDto) => {
    const { data } = await axiosInstance.post<Fee>('/fees/', dto);
    return data;
  },

  update: async (id: string, dto: UpdateFeeDto) => {
    const { data } = await axiosInstance.patch<Fee>(`/fees/${id}/`, dto);
    return data;
  },

  delete: async (id: string) => {
    await axiosInstance.delete(`/fees/${id}/`);
  },
};
