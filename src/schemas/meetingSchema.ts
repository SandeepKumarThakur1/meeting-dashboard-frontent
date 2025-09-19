import { z } from "zod";

export const meetingSchema = z.object({
    topic: z.string().min(2, "Topic is required"),
    category: z.string().min(2, "Category is required"),
    numUsers: z.number().min(1, "At least one user required"),
    date: z.string().nonempty("Date is required"),
    time: z.string().nonempty("Time is required"),
    amPm: z.enum(["AM", "PM"]),
    timeZone: z.string().nonempty("Time zone is required"),
    durationHours: z.number().min(0, "Hours cannot be negative"),
    durationMinutes: z.number().min(0, "Minutes cannot be negative"),
});

export type MeetingFormValues = z.infer<typeof meetingSchema>;
