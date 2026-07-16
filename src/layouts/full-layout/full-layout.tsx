import { useAppDispatch } from '@/hooks/redux';
import { useGetIngredientsQuery } from '@/store/api/ingredientsApi';
import { setIngredients } from '@/store/modules/ingredients/ingredient-slice';
import { Preloader } from '@krgaa/react-developer-burger-ui-components';
import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';

import { AppHeader } from '@components/app-header/app-header.tsx';
import { ErrorMessage } from '@components/error-message/error-message.tsx';
import { usePageTracking } from '@hooks/usePageTracking.ts';

import type { Ingredient } from '@/types/Ingredient.ts';

import styles from './full-layout.module.css';

export const FullLayout = (): React.JSX.Element => {
  usePageTracking();
  const { data: dataIngredients, isLoading, isError } = useGetIngredientsQuery();

  const dispatch = useAppDispatch();

  const ingredients: Ingredient[] = dataIngredients?.data ?? [];

  useEffect(() => {
    if (ingredients.length > 0) {
      dispatch(setIngredients(ingredients));
    }
  }, [ingredients, dispatch]);

  return (
    <div className={styles.app}>
      <AppHeader />
      <main className={`${styles.main} pl-5 pr-5`}>
        {isLoading ? <Preloader /> : isError ? <ErrorMessage /> : <Outlet />}
      </main>
    </div>
  );
};
