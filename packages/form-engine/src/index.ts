import { ConditionalRule, FormField } from '@formbuilder/shared-types';

function evaluateRule(rule: ConditionalRule, value: unknown): boolean {
  switch (rule.operator) {
    case 'equals':
      return value === rule.value;
    case 'notEquals':
      return value !== rule.value;
    case 'contains':
      return String(value ?? '').includes(String(rule.value));
    case 'greaterThan':
      return Number(value) > Number(rule.value);
    default:
      return true;
  }
}

export function isFieldVisible(field: FormField, values: Record<string, unknown>): boolean {
  if (!field.conditional?.length) return true;
  return field.conditional.every((rule) => evaluateRule(rule, values[rule.sourceFieldId]));
}

export function getVisibleFields(fields: FormField[], values: Record<string, unknown>): FormField[] {
  return fields.filter((field) => isFieldVisible(field, values));
}
