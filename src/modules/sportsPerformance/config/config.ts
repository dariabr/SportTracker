import { PerformanceField } from '../models/Performance';

export interface PerformanceConfig {
  enabledFields: PerformanceField[];
  listFields: PerformanceField[];
  sortBy?: PerformanceField;
}

export const defaultConfig: PerformanceConfig = {
  enabledFields: ['distance', 'duration', 'heartRate', 'notes'],
  listFields: ['title', 'date', 'distance', 'duration'],
  sortBy: 'date',
};
