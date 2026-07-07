import { WS_BASE_URL } from '@/constants/urls';
import { refreshToken } from '@/utils/refreshToken';

import type { Order } from '@/types/orders';

export type OrderResponse = {
  success: boolean;
  orders: Order[];
  total: number;
  totalToday: number;
  message?: string;
};

type CreateSocketArgs<T> = {
  updateCachedData: (updater: (arg: T) => T) => void;
  cacheEntryRemoved: Promise<void>;
  cacheDataLoaded: Promise<void>;
  url: string;
  auth: boolean;
};

export const createSocket = async <T>({
  updateCachedData,
  cacheEntryRemoved,
  cacheDataLoaded,
  url,
  auth,
}: CreateSocketArgs<T>): Promise<void> => {
  let socket: WebSocket | null = null;
  let isUnsubscribed = false;
  let reconnectTimerId: ReturnType<typeof setTimeout> | null = null;

  const connect = (): void => {
    const RECONNECT_PERIOD = 3000;

    if (reconnectTimerId !== null) {
      clearTimeout(reconnectTimerId);
      reconnectTimerId = null;
    }

    let currentUrl = `${WS_BASE_URL}${url}`;

    if (auth) {
      const token = localStorage.getItem('accessToken');
      const clearedToken = token?.replace('Bearer ', '');
      if (clearedToken) {
        currentUrl += `?token=${clearedToken}`;
      }
    }

    socket = new WebSocket(currentUrl);

    socket.onmessage = async (event: MessageEvent<string>): Promise<void> => {
      let parsed: unknown;
      try {
        parsed = JSON.parse(event.data);
      } catch (e) {
        console.error('Ошибка парсинга JSON', e);
        return;
      }

      if (typeof parsed === 'object' && parsed !== null && 'success' in parsed) {
        const message = parsed as T;

        if (
          (message as unknown as OrderResponse).message === 'Invalid or missing token'
        ) {
          const newToken = await refreshToken();
          socket?.close();

          if (newToken) {
            connect();
          } else {
            console.error('Не удалось обновить токен');
          }
          return;
        }

        updateCachedData(() => message);
      } else {
        console.warn('Получено сообщение неподходящего формата', parsed);
      }
    };

    socket.onclose = (): void => {
      console.warn('Соединение разорвано. Проверка необходимости переподключения...');

      if (!isUnsubscribed) {
        reconnectTimerId = setTimeout(connect, RECONNECT_PERIOD);
      }
    };
  };

  try {
    await cacheDataLoaded;
    connect();
  } catch (e) {
    console.warn(e);
  }

  await cacheEntryRemoved;
  isUnsubscribed = true;

  if (reconnectTimerId !== null) {
    clearTimeout(reconnectTimerId);
    reconnectTimerId = null;
  }

  if (socket !== null) {
    (socket as WebSocket).close();
  }
};
