import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { Order, Statuses } from '@/types/orders';

export type OrdersState = {
  list: Order[];
  total: number;
  totalToday: number;
};

const initialState: OrdersState = {
  list: [],
  total: 0,
  totalToday: 0,
};

export const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    setOrders: (state: OrdersState, action: PayloadAction<Order[]>) => {
      const requiredFields = [
        'createdAt',
        'ingredients',
        'name',
        'number',
        'status',
        'updatedAt',
        '_id',
      ];

      state.list = action.payload.filter((order: Order) =>
        Object.keys(order).reduce((acc, key) => {
          if (!requiredFields.includes(key)) acc = false;
          return acc;
        }, true)
      );
    },
    setTotal: (state: OrdersState, action: PayloadAction<number>) => {
      state.total = action.payload;
    },
    setTotalToday: (state: OrdersState, action: PayloadAction<number>) => {
      state.totalToday = action.payload;
    },
  },
  selectors: {
    selectOrders: (state: OrdersState) => state.list,
    selectTotal: (state: OrdersState) => state.total,
    selectTotalToday: (state: OrdersState) => state.totalToday,
    selectOrdersByStatus:
      (state: OrdersState) =>
      (status: Statuses): Order[] =>
        state.list.filter((order) => order.status === status),
    selectOrderById:
      (state: OrdersState) =>
      (id: string): Order | null =>
        state.list.find((order: Order) => order._id === id) ?? null,
  },
});

export const { setOrders, setTotal, setTotalToday } = ordersSlice.actions;
export const {
  selectOrders,
  selectOrdersByStatus,
  selectTotal,
  selectTotalToday,
  selectOrderById,
} = ordersSlice.selectors;

export default ordersSlice.reducer;
