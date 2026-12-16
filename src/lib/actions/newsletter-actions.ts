"use server";

import { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { getLocale } from "@/i18n/get-locale";
import { newsletterSchema } from "@/lib/validations/newsletter";

export type NewsletterState = {
  status: "idle" | "success" | "already" | "invalid" | "error";
};

export async function subscribeToNewsletter(
  _prev: NewsletterState,
  formData: FormData
): Promise<NewsletterState> {
  // Honeypot: real visitors never see or fill this field. Bots do.
  if (String(formData.get("website") ?? "").length > 0) return { status: "success" };

  const parsed = newsletterSchema.safeParse({
    email: formData.get("email"),
    locale: await getLocale(),
  });
  if (!parsed.success) return { status: "invalid" };

  try {
    const existing = await db.newsletterSubscriber.findUnique({
      where: { email: parsed.data.email },
      select: { id: true },
    });
    if (existing) return { status: "already" };

    await db.newsletterSubscriber.create({ data: parsed.data });
    return { status: "success" };
  } catch (error) {
    // Two simultaneous sign-ups can still race past the lookup above.
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { status: "already" };
    }
    console.error("[newsletter] subscription failed", error);
    return { status: "error" };
  }
}
