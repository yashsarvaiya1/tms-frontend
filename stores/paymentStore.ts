import { create } from 'zustand';
import { RecordPayment } from '@/models/payment';

interface PaymentStore {
  selectedPayment: RecordPayment | null;
  setSelectedPayment: (payment: RecordPayment | null) => void;
  activeStudentIdFilter: string | null;
  setActiveStudentIdFilter: (id: string | null) => void;
}

export const usePaymentStore = create<PaymentStore>((set) => ({
  selectedPayment: null,
  setSelectedPayment: (payment) => set({ selectedPayment: payment }),
  activeStudentIdFilter: null,
  setActiveStudentIdFilter: (id) => set({ activeStudentIdFilter: id }),
}));
