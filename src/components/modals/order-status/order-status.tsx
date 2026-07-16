import doneImg from '@/assets/images/done.svg';

import type { OrderStatusProps } from './types.ts';

import styles from './order-status.module.css';

export const OrderStatus = ({
  identification,
  status = 'success',
}: OrderStatusProps): React.JSX.Element => {
  return (
    <div className={styles.container}>
      {!!identification && (
        <h3
          className="mb-8 text text_type_digits-large"
          data-testid="order-status-identification"
        >
          {identification}
        </h3>
      )}

      <span className="mb-15 text text_type_main-medium">идентификатор заказа</span>
      {status === 'success' && (
        <>
          <img
            className={`${styles.image} mb-15 pt-1`}
            src={`${doneImg}`}
            alt="Иконка успешного статуса"
          />
          <span className="pt-3 mb-2 text text_type_main-default">
            Ваш заказ начали готовить
          </span>
          <span className="text text_type_main-default text_color_inactive">
            Дождитесь готовности на орбитальной станции
          </span>
        </>
      )}
    </div>
  );
};
