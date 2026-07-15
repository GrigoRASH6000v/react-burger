import { createContext } from 'react';
type AnalyticState = {
  yandexId?: number;
};

export const Analytic = createContext<AnalyticState>({});
Analytic.displayName = 'AnalyticContext';
