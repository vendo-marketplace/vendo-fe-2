import { EmailInputSchema } from "@/utils/schemes-valid/common/email"
import { PasswordInputSchema } from "@/utils/schemes-valid/common/password"

export const AuthorizationSchema = EmailInputSchema.concat(PasswordInputSchema)
