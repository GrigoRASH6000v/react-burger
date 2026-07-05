import { useAppSelector } from '@/hooks/redux';
import { selectIngredientsById } from '@/store/modules/ingredients/ingredient-slice';
import { formatRelativeDate } from '@/utils/formatRelativeDate';
import { CurrencyIcon } from '@krgaa/react-developer-burger-ui-components';
import { nanoid } from 'nanoid';
import { useMemo } from 'react';

import type { OrderIngredient } from './types';
import type { RootState } from '@/store';
import type { Order as OrderType } from '@/types/orders';
import type { CSSProperties } from 'react';

import styles from './order.module.css';

export const Order = ({
  name,
  number,
  status,
  createdAt,
  ingredients,
  statusIsShow,
}: OrderType): React.JSX.Element => {
  const ingredientsData: OrderIngredient[] = useAppSelector((state: RootState) =>
    ingredients.reduce((acc, id) => {
      const result = selectIngredientsById(state)(id);
      result && acc.push({ ...result, nId: nanoid() });
      return acc;
    }, [] as OrderIngredient[])
  );

  const limitedIngredients = useMemo(() => {
    return ingredientsData.reduce((acc, ingredient, index) => {
      if (index < 5) {
        acc.push(ingredient);
      } else if (index === 5) {
        acc.push({
          ...ingredient,
          moreCount: ingredientsData.length - 5,
        });
      }

      return acc;
    }, [] as OrderIngredient[]);
  }, [ingredientsData]);

  const formattedDate: string = useMemo(() => {
    return formatRelativeDate(createdAt);
  }, [createdAt]);

  const getIngredientStyle = (index: number): Pick<CSSProperties, 'zIndex'> => ({
    zIndex: limitedIngredients.length - index,
  });

  const currentStatus = useMemo(
    () => (status === 'done' ? 'Выполнен' : status === 'pending' ? 'В процессе' : ''),
    [status]
  );

  return (
    <div className={styles.order}>
      <span className={`text text_type_digits-default ${styles.number}`}>#{number}</span>
      <span className={`text text_type_main-default text_color_inactive ${styles.date}`}>
        {formattedDate}
      </span>
      <div className={styles.name}>
        <span className="text text_type_main-medium">{name}</span>
        {statusIsShow && (
          <span
            className={`mt-2 text text_type_main-default ${status === 'done' ? styles.status_done : ''}`}
          >
            {currentStatus}
          </span>
        )}
      </div>

      <ul className={styles.ingredients}>
        {limitedIngredients.map((ingredient, index) => (
          <li
            key={ingredient.nId}
            className={`border-gradient ${styles.ingredient}`}
            style={getIngredientStyle(index)}
          >
            <img
              className={ingredient.moreCount ? styles.shadow : ''}
              src={ingredient.image_mobile}
              alt={`Изображение ингредиента: ${name}`}
            />
            {ingredient.moreCount && (
              <span className={`text text_type_digits-default ${styles.plus_count}`}>
                +{ingredient.moreCount}
              </span>
            )}
          </li>
        ))}
      </ul>
      <div className={styles.price}>
        <span className="text text_type_digits-default">480</span>
        <CurrencyIcon className="ml-2" type="primary" />
      </div>
    </div>
  );
};
