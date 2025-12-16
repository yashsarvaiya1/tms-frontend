export interface Fee {
  id: string;
  medium: 'HINDI' | 'GUJARATI' | 'ENGLISH';
  standard: string;
  order: number;
  amount: string;
  created_at: string;
  updated_at: string;
}

export interface CreateFeeDto {
  medium: 'HINDI' | 'GUJARATI' | 'ENGLISH';
  standard: string;
  order: number;
  amount: string;
}

export interface UpdateFeeDto extends Partial<CreateFeeDto> {}

export const MEDIUM_OPTIONS = [
  { value: 'HINDI', label: 'Hindi' },
  { value: 'GUJARATI', label: 'Gujarati' },
  { value: 'ENGLISH', label: 'English' },
] as const;
