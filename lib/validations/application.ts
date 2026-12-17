import { z } from "zod";

/** Only web links: a javascript: or data: link would be clickable in the email. */
const isWebLink = (value: string) => {
  try {
    const { protocol } = new URL(value);
    return protocol === "https:" || protocol === "http:";
  } catch {
    return false;
  }
};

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
    .max(254, "Email is too long.")
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(20, "Phone number is too long.")
    .regex(/^[0-9+\-()\s]+$/, "Please enter a valid phone number."),
  roleId: z.string().min(1).max(80),
  roleTitle: z.string().trim().min(1).max(120),
  resumeLink: z
    .string()
    .trim()
    .min(1, "Please share a resume link (Drive, Dropbox, LinkedIn, etc.).")
    .max(500, "Link is too long.")
    .url("Please enter a valid URL.")
    .refine(isWebLink, "Please enter a link starting with https://"),
  coverNote: z
    .string()
    .trim()
    .max(1500, "Note is too long.")
    .optional()
    .or(z.literal("")),
  // Honeypot: hidden from people, so only bots fill it in.
  website: z.string().max(200).optional(),
});

export type ApplicationFormValues = z.infer<typeof applicationFormSchema>;
