import * as yup from "yup"
import { FULL_NAME_INVALID, FULL_NAME_REQUIRED } from "@/common/constants/validations"
import { FULL_NAME_REGEX } from "@/common/constants/constant"

export const FullNameInputSchema = yup.object().shape({
  fullName: yup.string().matches(FULL_NAME_REGEX, FULL_NAME_INVALID).required(FULL_NAME_REQUIRED),
})

export type FullNameInput = yup.Asserts<typeof FullNameInputSchema>
