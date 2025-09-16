import { PerformanceFormValues } from '../schemas/performanceSchema';

export const performanceFields: Array<{
  name: keyof PerformanceFormValues;
  type: 'text' | 'number' | 'date';
}> = [
  { name: 'title', type: 'text' },
  { name: 'date', type: 'date' },
  { name: 'distance', type: 'number' },
  { name: 'duration', type: 'number' },
  { name: 'heartRate', type: 'number' },
  { name: 'notes', type: 'text' },
];
