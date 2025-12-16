export interface ActiveStudent {
  id: string;
  student: string;
  student_name: string;
  batch?: string | null;
  batch_name?: string;
  joining_date: string;
  fee_status: 'DUE' | 'COMPLETED';
  fee_status_change_date: string;
  fee_amount: string;
  overall_amount: string;
  is_active: boolean;
  is_due_today?: boolean;
  days_until_due?: number | null;
  created_at: string;
  updated_at: string;
}

export interface CreateActiveStudentDto {
  student_id: string;
  joining_date: string;
  fee_amount?: string;
  overall_amount?: string;
  batch_id?: string | null;
}

export interface UpdateActiveStudentDto {
  joining_date?: string;
  fee_status?: 'DUE' | 'COMPLETED';
  fee_status_change_date?: string;
  fee_amount?: string;
  overall_amount?: string;
  is_active?: boolean;
  batch?: string | null;
}

export const FEE_STATUS_OPTIONS = [
  { value: 'DUE', label: 'Due', color: 'destructive' },
  { value: 'COMPLETED', label: 'Completed', color: 'success' },
] as const;
