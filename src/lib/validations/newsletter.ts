import { z } from "zod";
import { locales } from "@/i18n/config";

export const newsletterSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email().max(254)),
  locale: z.enum(locales).default("ar"),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;
