import { useMetrika } from '@/hooks/useMetrika';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const usePageTracking = (): void => {
  const location = useLocation();
  const ym = useMetrika();

  useEffect(() => {
    // Отправляем хит в Яндекс Метрику
    ym('hit', location.pathname + location.search);
  }, [location, ym]);
};
