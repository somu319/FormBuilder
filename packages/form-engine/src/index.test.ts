import { getVisibleFields } from './index';

const fields = [
  { id: 'name', label: 'Name', type: 'text' as const },
  {
    id: 'company',
    label: 'Company',
    type: 'text' as const,
    conditional: [{ sourceFieldId: 'isEmployed', operator: 'equals' as const, value: true }],
  },
];

describe('form engine', () => {
  it('filters conditional fields', () => {
    expect(getVisibleFields(fields, { isEmployed: true })).toHaveLength(2);
    expect(getVisibleFields(fields, { isEmployed: false })).toHaveLength(1);
  });
});
