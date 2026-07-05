import { authApi } from '@/store/api/authApi/authApi';
import { ingredientsApi } from '@/store/api/ingredientsApi';
import { ordersApi } from '@/store/api/ordersApi';
import { combineSlices, configureStore } from '@reduxjs/toolkit';

import burgerConstructorSliceReducer from './modules/burger-constructor/burger-constructor-slice';
import ingredientsSliceReducer from './modules/ingredients/ingredient-slice';
import ordersSliceReducer from './modules/orders/orders-slice';
import userSliceReducer from './modules/user/user-slice';

const rootReducer = combineSlices(ingredientsApi, ordersApi, authApi, {
  burgerConstructor: burgerConstructorSliceReducer,
  ingredients: ingredientsSliceReducer,
  user: userSliceReducer,
  orders: ordersSliceReducer,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware()
      .concat(ingredientsApi.middleware)
      .concat(ordersApi.middleware)
      .concat(authApi.middleware);
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
