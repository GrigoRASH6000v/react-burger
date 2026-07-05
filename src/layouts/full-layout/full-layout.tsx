import { useAppDispatch } from '@/hooks/redux';
import { useGetIngredientsQuery } from '@/store/api/ingredientsApi';
import { useGetOrdersQuery } from '@/store/api/ordersApi';
import { setIngredients } from '@/store/modules/ingredients/ingredient-slice';
import { setOrders, setTotal, setTotalToday } from '@/store/modules/orders/orders-slice';
import { Preloader } from '@krgaa/react-developer-burger-ui-components';
import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';

import { AppHeader } from '@components/app-header/app-header.tsx';
import { ErrorMessage } from '@components/error-message/error-message.tsx';

import type { Ingredient } from '@/types/Ingredient.ts';
import type { Order } from '@/types/orders';

import styles from './full-layout.module.css';

export const FullLayout = (): React.JSX.Element => {
  const { data: dataIngredients, isLoading, isError } = useGetIngredientsQuery();
  const { data: dataOrders, isLoading: orderIsloading } = useGetOrdersQuery();

  const dispatch = useAppDispatch();

  const ingredients: Ingredient[] = dataIngredients?.data ?? [];
  const orders: Order[] = dataOrders?.orders ?? [];
  const totalOrders: number = dataOrders?.total ?? 0;
  const totalOrdersTodey: number = dataOrders?.totalToday ?? 0;

  useEffect(() => {
    if (ingredients.length > 0) {
      dispatch(setIngredients(ingredients));
    }

    if (orders.length > 0) {
      dispatch(setOrders(orders));
    }

    if (totalOrders) {
      dispatch(setTotal(totalOrders));
    }

    if (totalOrdersTodey) {
      dispatch(setTotalToday(totalOrdersTodey));
    }
  }, [ingredients, orders, totalOrders, dispatch]);

  return (
    <div className={styles.app}>
      <AppHeader />
      <main className={`${styles.main} pl-5 pr-5`}>
        {isLoading || orderIsloading ? (
          <Preloader />
        ) : isError ? (
          <ErrorMessage />
        ) : (
          <Outlet />
        )}
      </main>
    </div>
  );
};
