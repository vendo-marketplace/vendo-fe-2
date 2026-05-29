import * as yup from "yup"
import { EMAIL_INVALID, EMAIL_REQUIRED } from "@/common/constants/validations"
import { EMAIL_REGEX } from "@/common/constants/constant"

export const EmailInputSchema = yup.object().shape({
  email: yup.string().matches(EMAIL_REGEX, EMAIL_INVALID).required(EMAIL_REQUIRED),
})

export type EmailInput = yup.Asserts<typeof EmailInputSchema>
