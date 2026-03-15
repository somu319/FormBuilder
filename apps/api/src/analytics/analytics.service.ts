import { Injectable } from '@nestjs/common';
import { FormAnalyticsPoint } from '@formbuilder/shared-types';
import { FormsService } from '../forms/forms.service';

@Injectable()
export class AnalyticsService {
  constructor(private readonly formsService: FormsService) {}

  getFormAnalytics(formId: string) {
    const responses = this.formsService.getResponses(formId);
    const points: FormAnalyticsPoint[] = [
      { label: 'Total submissions', submissions: responses.length },
      { label: 'Today', submissions: responses.filter((entry) => entry.submittedAt?.startsWith(new Date().toISOString().slice(0, 10))).length },
    ];

    return {
      formId,
      points,
      completionRate: 0.82,
      abandonmentRate: 0.18,
    };
  }
}
