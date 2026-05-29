import i18next from "i18next"
import { SIGNUP_OTP_LENGTH } from "./constant"

export const EMAIL_INVALID = i18next.t("Невірний формат електронної пошти")
export const EMAIL_REQUIRED = i18next.t("Електронна пошта обов'язкова")

export const PASSWORD_INVALID = i18next.t(
  "Пароль повинен містити мінімум 8 символів, включаючи велику та малу літери, цифру та спеціальний символ",
)
export const PASSWORD_REQUIRED = i18next.t("Пароль обов'язковий")
export const PASSWORD_MISMATCH = i18next.t("Паролі повинні співпадати")

export const CONFIRM_PASSWORD_REQUIRED = i18next.t("Підтвердження пароля обов'язкове")

export const FULL_NAME_INVALID = i18next.t(
  "Ім'я та прізвище повинні починатися з великої літери та бути розділені пробілом",
)
export const FULL_NAME_REQUIRED = i18next.t("Повне ім'я обов'язкове")

export const BIRTH_DATE_REQUIRED = i18next.t("Дата народження обов'язкова")
export const BIRTH_DATE_INVALID = i18next.t("Невірний формат дати")
export const BIRTH_DATE_FUTURE = i18next.t("Дата народження не може бути в майбутньому")
export const BIRTH_DATE_TOO_OLD = i18next.t("Дата народження повинна бути після 1900 року")
export const BIRTH_DATE_MIN_AGE = i18next.t("Користувач повинен бути не молодше 18 років")

export const AGREE_TO_TERMS_REQUIRED = i18next.t("Потрібна згода на обробку персональних даних")
export const AGREE_TO_TERMS_MUST_BE_TRUE = i18next.t(
  "Ви повинні погодитися з обробкою персональних даних",
)

export const OTP_INVALID = i18next.t("Код повинен містити {{length}} цифр", {
  length: SIGNUP_OTP_LENGTH,
})
export const OTP_REQUIRED = i18next.t("Код підтвердження обов'язковий")
