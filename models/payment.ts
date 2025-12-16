export interface Transaction {
  date: string;
  amount: string;
}

export interface RecordPayment {
  id: string;
  active_student: string;
  student_name: string;
  fee_amount: string;
  transactions: Transaction[];
  months: number;
  note: string;
  record_cutoff_date: string;
  total_paid: string;
  created_at: string;
  updated_at: string;
}

export interface ProcessPaymentDto {
  active_student_id: string;
  transaction_date: string;
  amount: string;
  months: number;
  note?: string;
}
