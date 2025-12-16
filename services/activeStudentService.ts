import axiosInstance from '@/lib/axios';
import { ActiveStudent, CreateActiveStudentDto, UpdateActiveStudentDto } from '@/models/activeStudent';

export const activeStudentService = {
  getAll: async (params?: { fee_status?: string; is_active?: boolean; search?: string; ordering?: string }) => {
    const { data } = await axiosInstance.get<{ results: ActiveStudent[]; count: number }>('/active-students/', { params });
    return data;
  },

  getById: async (id: string) => {
    const { data } = await axiosInstance.get<ActiveStudent>(`/active-students/${id}/`);
    return data;
  },

  create: async (dto: CreateActiveStudentDto) => {
    const { data } = await axiosInstance.post<ActiveStudent>('/active-students/create_or_reactivate/', dto);
    return data;
  },

  update: async (id: string, dto: UpdateActiveStudentDto) => {
    const { data } = await axiosInstance.patch<ActiveStudent>(`/active-students/${id}/`, dto);
    return data;
  },

  delete: async (id: string) => {
    await axiosInstance.delete(`/active-students/${id}/`);
  },

  getDueStudents: async () => {
    const { data } = await axiosInstance.get<ActiveStudent[]>('/active-students/due_students/');
    return data;
  },

  getWithAdvance: async () => {
    const { data } = await axiosInstance.get<ActiveStudent[]>('/active-students/with_advance/');
    return data;
  },
};
