import { z } from "zod";

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name is too long."),
  workEmail: z
    .string()
    .trim()
    .min(1, "Work email is required.")
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(20, "Phone number is too long.")
    .regex(/^[0-9+\-()\s]+$/, "Please enter a valid phone number."),
  serviceInterest: z
    .string()
    .min(1, "Please select a service of interest."),
  projectBrief: z
    .string()
    .trim()
    .min(20, "Please provide at least a short description (20+ characters).")
    .max(2000, "Project brief is too long."),
  company: z.string().trim().max(100).optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
