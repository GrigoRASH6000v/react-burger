import { useAppSelector } from '@/hooks/redux';
import { selectTotal, selectTotalToday } from '@/store/modules/orders/orders-slice';

import type { FormattedList } from './types';
import type { Order as OrderType, Statuses } from '@/types/orders';

import styles from './order-statistic.module.css';

export const OrderStatistic = ({ list }: { list: OrderType[] }): React.JSX.Element => {
  const total = useAppSelector(selectTotal);
  const totalToday = useAppSelector(selectTotalToday);

  const formattedList = list.reduce(
    (acc, order: OrderType): FormattedList => {
      const status: Statuses = order.status;
      acc[status] ??= [[]];

      let arrIndex = acc[status].findIndex((el: OrderType[]) => el.length < 10);

      if (!~arrIndex && acc[status].length < 2) {
        acc[status].push([]);
        arrIndex = acc[status].length - 1;
      }

      if (~arrIndex) {
        acc[status][arrIndex].push(order);
      }

      return acc;
    },
    {
      done: [[]],
      pending: [[]],
    } as FormattedList
  );

  const getRuStatus = (enStatus: string): string => {
    switch (enStatus) {
      case 'created':
        return 'Создан';
      case 'pending':
        return 'В работе';
      case 'done':
        return 'Готовы';
      default:
        return 'Неизвестно';
    }
  };

  return (
    <div className={styles.grid}>
      <div className={styles.statuses}>
        {Object.keys(formattedList).map((status) =>
          formattedList[status as keyof FormattedList]
            ?.filter((column) => column.length)
            .map((column, idx) => (
              <div className={styles.status} key={`column-${status}-${idx}`}>
                <span className="text text_type_main-medium">
                  {getRuStatus(status)}:
                </span>
                <ul className={`mt-5 ${styles.list}`}>
                  {column.map((item: OrderType) => (
                    <li
                      key={item._id}
                      className={`text text_type_digits-default ${styles.number_accent}`}
                    >
                      {item.number}
                    </li>
                  ))}
                </ul>
              </div>
            ))
        )}
      </div>

      <div className={styles.completed_all}>
        <span>Выполнено за все время:</span>
        <span className={`text text_type_digits-default ${styles.big_digit}`}>
          {total}
        </span>
      </div>
      <div className={styles.completed_today}>
        <span>Выполнено за сегодня:</span>
        <span className={`text text_type_digits-default ${styles.big_digit}`}>
          {totalToday}
        </span>
      </div>
    </div>
  );
};
