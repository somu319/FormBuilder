import { FormsService } from '../src/forms/forms.service';

describe('FormsService', () => {
  it('stores submissions in memory', () => {
    const service = new FormsService();
    service.submit({ formId: 'onboarding', values: { email: 'test@example.com' } });
    expect(service.getResponses('onboarding')).toHaveLength(1);
  });
});
