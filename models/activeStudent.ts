export interface ActiveStudent {
  id: string;
  student: string;
  student_name: string;
  joining_date: string;
  fee_status: 'DUE' | 'COMPLETED';
  fee_status_change_date: string;
  fee_amount: string;
  overall_amount: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateActiveStudentDto {
  student_id: string;
  joining_date: string;
  fee_amount?: string;
  overall_amount?: string;
}

export interface UpdateActiveStudentDto {
  joining_date?: string;
  fee_status?: 'DUE' | 'COMPLETED';
  fee_status_change_date?: string;
  fee_amount?: string;
  overall_amount?: string;
  is_active?: boolean;
}

export const FEE_STATUS_OPTIONS = [
  { value: 'DUE', label: 'Due', color: 'destructive' },
  { value: 'COMPLETED', label: 'Completed', color: 'success' },
] as const;
