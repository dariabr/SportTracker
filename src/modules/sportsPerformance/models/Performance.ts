export interface Performance {
  id: string;
  title: string;
  date: string;
  metrics: {
    distance?: number;
    duration?: number;
    calories?: number;
    [key: string]: number | undefined;
  };
}

export type PerformanceField =
  | 'title'
  | 'date'
  | 'distance'
  | 'duration'
  | 'heartRate'
  | 'notes';
