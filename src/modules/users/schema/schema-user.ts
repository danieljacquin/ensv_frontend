import { z } from "zod";

export const schema = z.object({
    name: z.string().min(1, "name is required"),
    email: z.string().email("Email is invalid"),
    password: z.string().min(6, "password must have a least 6 characters"),
});


export type formValues = z.infer<typeof schema>;