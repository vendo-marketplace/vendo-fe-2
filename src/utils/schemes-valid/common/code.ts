import * as yup from "yup"
import { OTP_INVALID, OTP_REQUIRED } from "@/common/constants/validations"
import { SIGNUP_OTP_LENGTH } from "@/common/constants/constant"

export const CodeInputSchema = yup.object().shape({
  code: yup
    .string()
    .matches(new RegExp(`^\\d{${SIGNUP_OTP_LENGTH}}$`), OTP_INVALID)
    .required(OTP_REQUIRED),
})

export type CodeInput = yup.Asserts<typeof CodeInputSchema>
