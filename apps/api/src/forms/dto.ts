import { ApiProperty } from '@nestjs/swagger';
import { ConditionalRule, FieldType } from '@formbuilder/shared-types';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

class ConditionalRuleDto {
  @ApiProperty()
  @IsString()
  sourceFieldId!: string;

  @ApiProperty()
  @IsString()
  operator!: ConditionalRule['operator'];

  @ApiProperty()
  value!: string | number | boolean;
}

class FormFieldDto {
  @ApiProperty()
  @IsString()
  id!: string;

  @ApiProperty()
  @IsString()
  label!: string;

  @ApiProperty()
  @IsString()
  type!: FieldType;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  placeholder?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  required?: boolean;

  @ApiProperty({ required: false, type: [String] })
  @IsOptional()
  @IsArray()
  options?: string[];

  @ApiProperty({ required: false, type: [ConditionalRuleDto] })
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => ConditionalRuleDto)
  conditional?: ConditionalRuleDto[];
}

export class CreateFormDto {
  @ApiProperty()
  @IsString()
  name!: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ type: [FormFieldDto] })
  @ValidateNested({ each: true })
  @Type(() => FormFieldDto)
  fields!: FormFieldDto[];
}

export class SubmitFormDto {
  @ApiProperty()
  @IsString()
  formId!: string;

  @ApiProperty({ type: 'object', additionalProperties: true })
  @IsObject()
  values!: Record<string, string | number | boolean>;
}

export class UpdateFormDto extends CreateFormDto {
  @ApiProperty()
  @IsNumber()
  version!: number;
}
