import { create } from 'zustand';
import { Fee } from '@/models/fee';

interface FeeStore {
  selectedFee: Fee | null;
  setSelectedFee: (fee: Fee | null) => void;
  isDialogOpen: boolean;
  setIsDialogOpen: (open: boolean) => void;
}

export const useFeeStore = create<FeeStore>((set) => ({
  selectedFee: null,
  setSelectedFee: (fee) => set({ selectedFee: fee }),
  isDialogOpen: false,
  setIsDialogOpen: (open) => set({ isDialogOpen: open }),
}));
