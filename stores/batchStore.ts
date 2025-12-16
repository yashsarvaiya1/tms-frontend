import { create } from 'zustand';
import { Batch } from '@/models/batch';

interface BatchStore {
  selectedBatch: Batch | null;
  setSelectedBatch: (batch: Batch | null) => void;
  isDialogOpen: boolean;
  setIsDialogOpen: (open: boolean) => void;
  selectedBatchId: string | null;
  setSelectedBatchId: (id: string | null) => void;
}

export const useBatchStore = create<BatchStore>((set) => ({
  selectedBatch: null,
  setSelectedBatch: (batch) => set({ selectedBatch: batch }),
  isDialogOpen: false,
  setIsDialogOpen: (open) => set({ isDialogOpen: open }),
  selectedBatchId: null,
  setSelectedBatchId: (id) => set({ selectedBatchId: id }),
}));
