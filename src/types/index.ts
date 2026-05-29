export * from './auth';
export * from './catalog';

export interface ApiError {
  message: string;
  errors?: Record<string, string>;
  code: number;
  path: string;
}
