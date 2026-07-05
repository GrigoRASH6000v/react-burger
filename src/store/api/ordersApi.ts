import { WS_BASE_URL } from '@/constants/urls';
import { axiosBaseQuery } from '@/plugins/axiosBaseQuery.ts';
import { refreshToken } from '@/utils/refreshToken';
import { createApi } from '@reduxjs/toolkit/query/react';

import type { Order } from '@/types/orders';

type OrderResponse = {
  success: boolean;
  orders: Order[];
  total: number;
  totalToday: number;
  message?: string;
};

export type CreateOrderResponse = {
  success: boolean;
  name: string;
  order: {
    number: number;
  };
};

export type CreateOrderPayload = {
  ingredients: string[];
};

let socket: WebSocket | null = null;
let isUnsubscribed = false;
let reconnectTimerId: ReturnType<typeof setTimeout> | null = null;

export const ordersApi = createApi({
  reducerPath: 'ordersApi',
  baseQuery: axiosBaseQuery(),
  tagTypes: ['Orders'],
  endpoints: (builder) => ({
    getOrders: builder.query<OrderResponse, void>({
      query: () => ({
        url: '/orders',
        method: 'GET',
        auth: true,
      }),
      async onCacheEntryAdded(
        _,
        {
          // eslint-disable-next-line  @typescript-eslint/unbound-method
          updateCachedData,
          cacheEntryRemoved,
          cacheDataLoaded,
        }
      ): Promise<void> {
        const connect = (): void => {
          const RECONNECT_PERIOD = 3000;

          if (reconnectTimerId) {
            clearTimeout(reconnectTimerId);
            reconnectTimerId = null;
          }

          const token = localStorage.getItem('accessToken');
          const clearedToken = token?.replace('Bearer ', '');
          socket = new WebSocket(`${WS_BASE_URL}/orders/all/?token=${clearedToken}`);

          socket.onmessage = async (event: MessageEvent<string>): Promise<void> => {
            let parsed: unknown;
            try {
              parsed = JSON.parse(event.data);
            } catch (e) {
              console.error('Ошибка парсинга JSON', e);
              return;
            }

            if (typeof parsed === 'object' && parsed !== null && 'success' in parsed) {
              const message = parsed as OrderResponse;

              if (message.message === 'Invalid or missing token') {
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
            console.warn(
              'Соединение разорвано. Проверка необходимости переподключения...'
            );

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

        try {
          await cacheEntryRemoved;
        } finally {
          isUnsubscribed = true;
          reconnectTimerId && clearTimeout(reconnectTimerId);

          socket?.close();
        }
      },
    }),
    getOrder: builder.query<{ order: Order; success: boolean }, string>({
      query: (id) => ({
        url: `/orders/${id}`,
        method: 'GET',
        auth: true,
      }),
    }),
    createOrder: builder.mutation<CreateOrderResponse, CreateOrderPayload>({
      query: (data: CreateOrderPayload) => ({
        url: '/orders',
        method: 'POST',
        data,
        auth: true,
      }),
    }),
  }),
});

export const { useGetOrdersQuery, useCreateOrderMutation, useGetOrderQuery } = ordersApi;
