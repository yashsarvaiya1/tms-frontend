import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { studentService } from '@/services/studentService';
import { CreateStudentDto, UpdateStudentDto } from '@/models/student';
import { toast } from 'sonner';

export const useStudents = (params?: { medium?: string; standard?: string; search?: string; ordering?: string }) => {
  return useQuery({
    queryKey: ['students', params],
    queryFn: () => studentService.getAll(params),
  });
};

export const useStudent = (id: string) => {
  return useQuery({
    queryKey: ['student', id],
    queryFn: () => studentService.getById(id),
    enabled: !!id,
  });
};

export const useCreateStudent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dto: CreateStudentDto) => studentService.create(dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
      toast.success('Student created successfully!');
    },
    onError: () => {
      toast.error('Failed to create student');
    },
  });
};

export const useUpdateStudent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: UpdateStudentDto }) => studentService.update(id, dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
      toast.success('Student updated successfully!');
    },
    onError: () => {
      toast.error('Failed to update student');
    },
  });
};

export const useDeleteStudent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => studentService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
      toast.success('Student deleted successfully!');
    },
    onError: () => {
      toast.error('Failed to delete student');
    },
  });
};

export const useIncrementStandards = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => studentService.incrementStandards(),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
      queryClient.invalidateQueries({ queryKey: ['activeStudents'] });
      toast.success(`${data.count} students updated to next standard!`);
    },
    onError: () => {
      toast.error('Failed to increment standards');
    },
  });
};
