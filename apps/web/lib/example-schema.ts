import { FormSchema } from '@formbuilder/shared-types';

export const exampleSchema: FormSchema = {
  id: 'onboarding',
  name: 'Customer Onboarding',
  description: 'Starter schema showing dynamic fields and conditional logic.',
  version: 1,
  fields: [
    { id: 'fullName', label: 'Full name', type: 'text', required: true, placeholder: 'Ada Lovelace' },
    { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'ada@example.com' },
    { id: 'teamSize', label: 'Team size', type: 'number', placeholder: '25' },
    { id: 'plan', label: 'Plan', type: 'select', options: ['Starter', 'Growth', 'Enterprise'], required: true },
    {
      id: 'needsSso',
      label: 'Needs SSO? (type true/false in this scaffold)',
      type: 'text',
      placeholder: 'true',
    },
    {
      id: 'ssoProvider',
      label: 'SSO Provider',
      type: 'text',
      placeholder: 'Okta',
      conditional: [{ sourceFieldId: 'needsSso', operator: 'equals', value: 'true' }],
    },
    { id: 'notes', label: 'Notes', type: 'textarea', placeholder: 'Any extra context' },
  ],
};
