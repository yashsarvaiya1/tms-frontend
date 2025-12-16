export interface Batch {
  id: string;
  name: string;
  description: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateBatchDto {
  name: string;
  description?: string;
  is_active?: boolean;
}

export interface UpdateBatchDto {
  name?: string;
  description?: string;
  is_active?: boolean;
}

export const BATCH_SORT_OPTIONS = [
  { value: 'name', label: 'Name (A-Z)' },
  { value: '-name', label: 'Name (Z-A)' },
  { value: '-created_at', label: 'Newest First' },
  { value: 'created_at', label: 'Oldest First' },
] as const;
