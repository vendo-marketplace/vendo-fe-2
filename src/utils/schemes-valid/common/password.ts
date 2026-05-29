import * as yup from "yup"
import {
  CONFIRM_PASSWORD_REQUIRED,
  PASSWORD_INVALID,
  PASSWORD_MISMATCH,
  PASSWORD_REQUIRED,
} from "@/common/constants/validations"
import { PASSWORD_REGEX } from "@/common/constants/constant"

export const PasswordInputSchema = yup.object().shape({
  password: yup.string().matches(PASSWORD_REGEX, PASSWORD_INVALID).required(PASSWORD_REQUIRED),
})

export const ResetPasswordInputSchema = yup.object().shape({
  password: yup.string().matches(PASSWORD_REGEX, PASSWORD_INVALID).required(PASSWORD_REQUIRED),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], PASSWORD_MISMATCH)
    .required(CONFIRM_PASSWORD_REQUIRED),
})

export type PasswordInput = yup.Asserts<typeof PasswordInputSchema>
export type ResetPasswordInput = yup.Asserts<typeof ResetPasswordInputSchema>
