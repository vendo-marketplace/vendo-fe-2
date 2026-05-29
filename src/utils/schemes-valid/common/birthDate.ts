import * as yup from "yup"
import {
  BIRTH_DATE_FUTURE,
  BIRTH_DATE_INVALID,
  BIRTH_DATE_MIN_AGE,
  BIRTH_DATE_REQUIRED,
  BIRTH_DATE_TOO_OLD,
} from "@/common/constants/validations"

export const BirthDateInputSchema = yup.object().shape({
  birthDate: yup
    .string()
    .required(BIRTH_DATE_REQUIRED)
    .test("valid-date", BIRTH_DATE_INVALID, (value) => {
      if (!value) return false
      return !isNaN(new Date(value).getTime())
    })
    .test("not-future", BIRTH_DATE_FUTURE, (value) => {
      if (!value) return true
      return new Date(value) <= new Date()
    })
    .test("not-too-old", BIRTH_DATE_TOO_OLD, (value) => {
      if (!value) return true
      return new Date(value) >= new Date(1900, 0, 1)
    })
    .test("min-age", BIRTH_DATE_MIN_AGE, (value) => {
      if (!value) return true
      const birth = new Date(value)
      const today = new Date()
      let age = today.getFullYear() - birth.getFullYear()
      const monthDiff = today.getMonth() - birth.getMonth()
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) age--
      return age >= 18
    }),
})

export type BirthDateInput = yup.Asserts<typeof BirthDateInputSchema>
