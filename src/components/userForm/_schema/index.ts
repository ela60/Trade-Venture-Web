import signupSchema from "./signupSchema";
import { z } from 'zod';
import OtpSchema from "./otpSchema";
import RoleSchema from "./roleSchema";



type signFormData = z.infer<typeof signupSchema>;
type otpFormData = z.infer<typeof OtpSchema>;
type roleFormData = z.infer<typeof RoleSchema>;

export {
    signupSchema,
    OtpSchema,
    RoleSchema
}

export type {
    signFormData,
    otpFormData,
    roleFormData
}