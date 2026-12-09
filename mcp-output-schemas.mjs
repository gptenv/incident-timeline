import { z } from 'zod';
export const comparisonOutputs = { correlate_incident: z.record(z.string(), z.json()) };
