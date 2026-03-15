import { Injectable, NotFoundException } from '@nestjs/common';
import { FormResponse, FormSchema } from '@formbuilder/shared-types';
import { CreateFormDto, SubmitFormDto, UpdateFormDto } from './dto';

@Injectable()
export class FormsService {
  private forms = new Map<string, FormSchema>();
  private responses: FormResponse[] = [];

  constructor() {
    const seed: FormSchema = {
      id: 'onboarding',
      name: 'Customer Onboarding',
      description: 'Seed form stored in-memory. Replace with Mongo persistence.',
      version: 1,
      fields: [
        { id: 'fullName', label: 'Full name', type: 'text', required: true },
        { id: 'email', label: 'Email', type: 'email', required: true },
        { id: 'needsSso', label: 'Needs SSO?', type: 'text' },
        {
          id: 'ssoProvider',
          label: 'SSO Provider',
          type: 'text',
          conditional: [{ sourceFieldId: 'needsSso', operator: 'equals', value: 'true' }],
        },
      ],
    };

    this.forms.set(seed.id, seed);
  }

  list() {
    return Array.from(this.forms.values());
  }

  getById(id: string) {
    const form = this.forms.get(id);
    if (!form) throw new NotFoundException('Form not found');
    return form;
  }

  create(payload: CreateFormDto) {
    const form: FormSchema = {
      id: payload.name.toLowerCase().replace(/\s+/g, '-'),
      name: payload.name,
      description: payload.description,
      version: 1,
      fields: payload.fields,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.forms.set(form.id, form);
    return form;
  }

  update(id: string, payload: UpdateFormDto) {
    const current = this.getById(id);
    const next: FormSchema = {
      ...current,
      ...payload,
      updatedAt: new Date().toISOString(),
    };
    this.forms.set(id, next);
    return next;
  }

  submit(payload: SubmitFormDto) {
    this.getById(payload.formId);
    const submission: FormResponse = {
      formId: payload.formId,
      values: payload.values,
      submittedAt: new Date().toISOString(),
    };
    this.responses.push(submission);
    return submission;
  }

  getResponses(formId: string) {
    return this.responses.filter((entry) => entry.formId === formId);
  }
}
