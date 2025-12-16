import { create } from 'zustand';
import { ActiveStudent } from '@/models/activeStudent';

interface ActiveStudentStore {
  selectedActiveStudent: ActiveStudent | null;
  setSelectedActiveStudent: (activeStudent: ActiveStudent | null) => void;
  isDialogOpen: boolean;
  setIsDialogOpen: (open: boolean) => void;
  isPaymentDialogOpen: boolean;
  setIsPaymentDialogOpen: (open: boolean) => void;
}

export const useActiveStudentStore = create<ActiveStudentStore>((set) => ({
  selectedActiveStudent: null,
  setSelectedActiveStudent: (activeStudent) => set({ selectedActiveStudent: activeStudent }),
  isDialogOpen: false,
  setIsDialogOpen: (open) => set({ isDialogOpen: open }),
  isPaymentDialogOpen: false,
  setIsPaymentDialogOpen: (open) => set({ isPaymentDialogOpen: open }),
}));
