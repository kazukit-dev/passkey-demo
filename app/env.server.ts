import * as z from "zod";

const envSchema = z.object({
	RP_NAME: z.string().min(1),
	RP_ID: z.string().min(1),
	ORIGIN: z.string().min(1),
});

export const { RP_ID, RP_NAME, ORIGIN } = envSchema.parse(process.env);
