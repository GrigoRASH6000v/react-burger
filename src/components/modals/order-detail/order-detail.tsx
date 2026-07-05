import { useAppSelector } from '@/hooks/redux';
import { selectIngredientsById } from '@/store/modules/ingredients/ingredient-slice';
import { formatRelativeDate } from '@/utils/formatRelativeDate';
import { CurrencyIcon } from '@krgaa/react-developer-burger-ui-components';
import { nanoid } from 'nanoid';
import { useMemo } from 'react';

import type { OrderDetailIngredient } from './types';
import type { RootState } from '@/store';
import type { Order } from '@/types/orders';

import styles from './order-detail.module.css';

export const OrderDetail = (order: Order): React.JSX.Element => {
  const ingredientsData: OrderDetailIngredient[] = useAppSelector(
    (state: RootState) =>
      order?.ingredients.reduce((acc, id) => {
        const result = selectIngredientsById(state)(id);

        if (result) {
          const findIndex = acc.findIndex(
            (item: OrderDetailIngredient) => item._id === id
          );

          if (~findIndex) {
            acc[findIndex].count += 1;
          } else {
            acc.push({ ...result, count: 1, nId: nanoid() });
          }
        }

        return acc;
      }, [] as OrderDetailIngredient[]) ?? []
  );

  const amount = useMemo(() => {
    return ingredientsData.reduce((acc: number, ingredient: OrderDetailIngredient) => {
      acc = acc + ingredient.count * ingredient.price;
      return acc;
    }, 0);
  }, [ingredientsData]);

  if (!order) return <div>Нет информации по заказу</div>;

  const getStatus = (status: string): string =>
    status === 'done' ? 'Выполнен' : status === 'pending' ? 'В процессе' : 'Создан';

  return (
    <div className={styles.order_detail}>
      <div className={styles.table}>
        <span className={`text text_type_main-medium mb-3 ${styles.name}`}>
          {order.name}
        </span>
        <span className={`text text_type_main-small pt-1 pb-1 ${styles.status}`}>
          {getStatus(order.status)}
        </span>
        <span className={`text text_type_main-medium ${styles.structure}`}>Состав:</span>
        <ul className={`custom-scroll ${styles.list}`}>
          {ingredientsData.map((ingredient) => (
            <li key={ingredient.nId} className={styles.item}>
              <div className={`border-gradient ${styles.item_img_wrap}`}>
                <img src={ingredient.image_mobile} alt={ingredient.name} />
              </div>
              <span className="text text_type_main-small">{ingredient.name}</span>
              <div className={styles.item_price}>
                <span className="text text_type_digits-default">
                  {ingredient.count} x {ingredient.price}
                </span>
                <CurrencyIcon className="ml-2" type="primary" />
              </div>
            </li>
          ))}
        </ul>

        <div className={styles.footer}>
          <span className="text text_type_main-small text_color_inactive">
            {formatRelativeDate(order.createdAt)}
          </span>
          <div className={styles.footer_amount}>
            <span className="text text_type_digits-default">{amount}</span>
            <CurrencyIcon className="ml-2" type="primary" />
          </div>
        </div>
      </div>
    </div>
  );
};
