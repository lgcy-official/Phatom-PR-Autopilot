import { z } from 'zod';

export const ReviewResponseSchema = z.object({
  risk_level: z.enum(['low', 'medium', 'high']),
  risk_reasons: z.array(z.string()),
  summary: z.string(),
  inline_comments: z.array(z.object({
    file: z.string(),
    line: z.number(),
    comment: z.string(),
  })),
  missing_tests: z.array(z.string()),
  ship_recommendation: z.enum(['approve', 'request_changes', 'needs_discussion']),
  pr_description: z.string(),
});

export type ReviewResponse = z.infer<typeof ReviewResponseSchema>;
