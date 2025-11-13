import { z } from "zod";


const OtpSchema = z.object({
    otp: z.string()
      .min(4, { message: "OTP must be 4 characters" })
      .max(4, { message: "OTP must be 4 characters" })
      .regex(/^[0-9]+$/, { message: "OTP must contain only digits" })
  });



export default OtpSchema