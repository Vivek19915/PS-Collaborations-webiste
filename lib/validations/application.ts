import { z } from "zod";

export const applicationFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name is too long."),
  email: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(20, "Phone number is too long.")
    .regex(/^[0-9+\-()\s]+$/, "Please enter a valid phone number."),
  roleId: z.string().min(1),
  roleTitle: z.string().min(1),
  resumeLink: z
    .string()
    .trim()
    .min(1, "Please share a resume link (Drive, Dropbox, LinkedIn, etc.).")
    .url("Please enter a valid URL."),
  coverNote: z
    .string()
    .trim()
    .max(1500, "Note is too long.")
    .optional()
    .or(z.literal("")),
});

export type ApplicationFormValues = z.infer<typeof applicationFormSchema>;
