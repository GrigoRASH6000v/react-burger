import { Analytic } from '@/context/analytic';
import { useContext } from 'react';

type YandexMetrikaOptions = {
  trigger?: string;
  url?: string;
};

type YaMetrikaFn = (
  id: number | string,
  method: string,
  target?: unknown,
  options?: unknown
) => void;

export const useMetrika = () => {
  const { yandexId } = useContext(Analytic);

  return (
    method: string,
    idTarget: string,
    options: YandexMetrikaOptions = {}
  ): void => {
    const ym = (window as unknown as { ym?: YaMetrikaFn }).ym;

    if (ym && yandexId) {
      ym(yandexId, method, idTarget, options);
    }
  };
};
