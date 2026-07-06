import { axiosBaseQuery } from '@/plugins/axiosBaseQuery.ts';
import { createSocket } from '@/utils/createSocket';
import { createApi } from '@reduxjs/toolkit/query/react';

import type { Order } from '@/types/orders';

export type OrderResponse = {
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

export const ordersApi = createApi({
  reducerPath: 'ordersApi',
  baseQuery: axiosBaseQuery(),
  tagTypes: ['Orders'],
  keepUnusedDataFor: 5,
  endpoints: (builder) => ({
    getHistory: builder.query<OrderResponse, void>({
      query: () => ({
        url: '/orders',
        method: 'GET',
        auth: true,
      }),
      onCacheEntryAdded: (
        _,
        {
          // eslint-disable-next-line  @typescript-eslint/unbound-method
          updateCachedData,
          cacheEntryRemoved,
          cacheDataLoaded,
        }
      ) =>
        createSocket({
          updateCachedData,
          cacheEntryRemoved,
          cacheDataLoaded,
          url: '/orders',
          auth: true,
        }),
    }),
    getOrders: builder.query<OrderResponse, void>({
      query: () => ({
        url: '/orders/all',
        method: 'GET',
      }),
      onCacheEntryAdded: (
        _,
        {
          // eslint-disable-next-line  @typescript-eslint/unbound-method
          updateCachedData,
          cacheEntryRemoved,
          cacheDataLoaded,
        }
      ) =>
        createSocket({
          updateCachedData,
          cacheEntryRemoved,
          cacheDataLoaded,
          url: '/orders/all',
          auth: false,
        }),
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

export const {
  useGetHistoryQuery,
  useGetOrdersQuery,
  useCreateOrderMutation,
  useGetOrderQuery,
} = ordersApi;
