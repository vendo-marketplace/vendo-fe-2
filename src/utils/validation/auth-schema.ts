import { EmailInputSchema } from '@/utils/schemes-valid/common/email';
import { PasswordInputSchema, ResetPasswordInputSchema } from '@/utils/schemes-valid/common/password';
import { CodeInputSchema } from '@/utils/schemes-valid/common/code';
import { FullNameInputSchema } from '@/utils/schemes-valid/common/fullName';
import { BirthDateInputSchema } from '@/utils/schemes-valid/common/birthDate';

export const loginValidationSchema = EmailInputSchema.concat(PasswordInputSchema);

export const signupStep1ValidationSchema = EmailInputSchema.concat(PasswordInputSchema);

export const forgotPasswordValidationSchema = EmailInputSchema;

export const emailConfirmationValidationSchema = CodeInputSchema;

export const resetPasswordValidationSchema = ResetPasswordInputSchema;

export const personalInfoValidationSchema = FullNameInputSchema.concat(BirthDateInputSchema);