export interface Contact {
  name: string;
  number: string;
}

export interface Student {
  id: string;
  name: string;
  medium: 'HINDI' | 'GUJARATI' | 'ENGLISH';
  standard: string;
  contacts: Contact[];
  is_currently_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateStudentDto {
  name: string;
  medium: 'HINDI' | 'GUJARATI' | 'ENGLISH';
  standard: string;
  contacts: Contact[];
}

export interface UpdateStudentDto extends Partial<CreateStudentDto> {}
