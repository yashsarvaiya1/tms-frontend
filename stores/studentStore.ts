import { create } from 'zustand';
import { Student } from '@/models/student';

interface StudentStore {
  selectedStudent: Student | null;
  setSelectedStudent: (student: Student | null) => void;
  isDialogOpen: boolean;
  setIsDialogOpen: (open: boolean) => void;
}

export const useStudentStore = create<StudentStore>((set) => ({
  selectedStudent: null,
  setSelectedStudent: (student) => set({ selectedStudent: student }),
  isDialogOpen: false,
  setIsDialogOpen: (open) => set({ isDialogOpen: open }),
}));
