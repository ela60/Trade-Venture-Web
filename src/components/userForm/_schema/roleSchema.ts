import { z } from "zod";


const RoleSchema = z.object({
    email: z.string(),
    role: z.enum(["startup", "investor","admin","co-founder"], {
        errorMap: () => ({ message: "Role is required" }),
    }),
  });



export default RoleSchema