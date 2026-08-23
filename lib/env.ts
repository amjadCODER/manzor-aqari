import { z } from "zod";
const serverEnvSchema = z.object({
    AUTH_SECRET: z.string().min(32, "AUTH_SECRET must contain at least 32 characters"),
    DATABASE_URL: z.string().min(1, "DATABASE_URL is required")
});
let cachedEnv: z.infer<typeof serverEnvSchema> | undefined;
export function getServerEnv() {
    if (!cachedEnv) {
        cachedEnv = serverEnvSchema.parse({
            AUTH_SECRET: process.env.AUTH_SECRET,
            DATABASE_URL: process.env.DATABASE_URL
        });
    }
    return cachedEnv;
}
