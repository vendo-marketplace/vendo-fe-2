import * as yup from "yup"
import { CONFIRM_PASSWORD_REQUIRED, PASSWORD_MISMATCH } from "@/common/constants/validations"

export const ConfirmPasswordInputSchema = yup.object().shape({
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], PASSWORD_MISMATCH)
    .required(CONFIRM_PASSWORD_REQUIRED),
})

export type ConfirmPasswordInput = yup.Asserts<typeof ConfirmPasswordInputSchema>
