import { z } from 'zod';

export const performanceSchema = z.object({
  title: z.string().min(1),
  date: z.date(),
  distance: z.number().optional(),
  duration: z.number().optional(),
  heartRate: z.number().optional(),
  notes: z.string().optional(),
});

export type PerformanceFormValues = z.infer<typeof performanceSchema>;
