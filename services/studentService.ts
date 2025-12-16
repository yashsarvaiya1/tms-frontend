import axiosInstance from '@/lib/axios';
import { Student, CreateStudentDto, UpdateStudentDto } from '@/models/student';

export const studentService = {
  getAll: async (params?: { medium?: string; standard?: string; search?: string; ordering?: string }) => {
    const { data } = await axiosInstance.get<{ results: Student[]; count: number }>('/students/', { params });
    return data;
  },

  getById: async (id: string) => {
    const { data } = await axiosInstance.get<Student>(`/students/${id}/`);
    return data;
  },

  create: async (dto: CreateStudentDto) => {
    const { data } = await axiosInstance.post<Student>('/students/', dto);
    return data;
  },

  update: async (id: string, dto: UpdateStudentDto) => {
    const { data } = await axiosInstance.patch<Student>(`/students/${id}/`, dto);
    return data;
  },

  delete: async (id: string) => {
    await axiosInstance.delete(`/students/${id}/`);
  },

  incrementStandards: async () => {
    const { data } = await axiosInstance.post<{ message: string; count: number }>('/students/increment_standards/');
    return data;
  },
};
