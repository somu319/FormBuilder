export type FieldType = 'text' | 'email' | 'number' | 'select' | 'textarea' | 'checkbox';

export interface ConditionalRule {
  sourceFieldId: string;
  operator: 'equals' | 'notEquals' | 'contains' | 'greaterThan';
  value: string | number | boolean;
}

export interface FormField {
  id: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  required?: boolean;
  options?: string[];
  conditional?: ConditionalRule[];
}

export interface FormSchema {
  id: string;
  name: string;
  description?: string;
  version: number;
  fields: FormField[];
  createdAt?: string;
  updatedAt?: string;
}

export interface FormResponse {
  formId: string;
  values: Record<string, string | number | boolean>;
  submittedAt?: string;
}

export interface FormAnalyticsPoint {
  label: string;
  submissions: number;
}
