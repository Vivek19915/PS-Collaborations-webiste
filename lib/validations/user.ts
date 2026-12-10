import { z } from "zod";

export const ROLES = ["admin", "poster"] as const;

export const ROLE_LABELS: Record<(typeof ROLES)[number], string> = {
  admin: "Admin",
  poster: "Job poster",
};

export const passwordSchema = z
  .string()
  .min(8, "Use at least 8 characters.")
  .max(128, "Use at most 128 characters.");

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email("Enter a valid email address.").max(254));

export const newUserSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  role: z.enum(ROLES),
});

export const updateUserSchema = z.union([
  z.object({ password: passwordSchema }),
  z.object({ role: z.enum(ROLES) }),
]);

export const changeOwnPasswordSchema = z.object({
  currentPassword: z.string().min(1, "Enter your current password.").max(256),
  newPassword: passwordSchema,
});
