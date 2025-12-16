import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { activeStudentService } from '@/services/activeStudentService';
import { CreateActiveStudentDto, UpdateActiveStudentDto } from '@/models/activeStudent';
import { toast } from 'sonner';

export const useActiveStudents = (params?: { fee_status?: string; is_active?: boolean; search?: string; ordering?: string }) => {
  return useQuery({
    queryKey: ['activeStudents', params],
    queryFn: () => activeStudentService.getAll(params),
  });
};

export const useActiveStudent = (id: string) => {
  return useQuery({
    queryKey: ['activeStudent', id],
    queryFn: () => activeStudentService.getById(id),
    enabled: !!id,
  });
};

export const useCreateActiveStudent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dto: CreateActiveStudentDto) => activeStudentService.create(dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activeStudents'] });
      queryClient.invalidateQueries({ queryKey: ['students'] });
      toast.success('Student enrolled successfully!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to enroll student');
    },
  });
};

export const useUpdateActiveStudent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: UpdateActiveStudentDto }) => activeStudentService.update(id, dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activeStudents'] });
      queryClient.invalidateQueries({ queryKey: ['students'] });
      toast.success('Enrollment updated successfully!');
    },
    onError: () => {
      toast.error('Failed to update enrollment');
    },
  });
};

export const useDeleteActiveStudent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => activeStudentService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activeStudents'] });
      queryClient.invalidateQueries({ queryKey: ['students'] });
      toast.success('Enrollment deleted successfully!');
    },
    onError: () => {
      toast.error('Failed to delete enrollment');
    },
  });
};

export const useDueStudents = () => {
  return useQuery({
    queryKey: ['dueStudents'],
    queryFn: () => activeStudentService.getDueStudents(),
  });
};

export const useStudentsWithAdvance = () => {
  return useQuery({
    queryKey: ['studentsWithAdvance'],
    queryFn: () => activeStudentService.getWithAdvance(),
  });
};
