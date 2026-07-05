import { OrderList } from '@/components/order-list/order-list';
import { useAppSelector } from '@/hooks/redux';
import { selectOrders } from '@/store/modules/orders/orders-slice';

import { OrderStatistic } from '@components/order-statistic/order-statistic.tsx';

import type { Order as OrderType } from '@/types/orders';

import styles from './feed-page.module.css';

export const FeedPage = (): React.JSX.Element => {
  const orders: OrderType[] = useAppSelector(selectOrders);

  return (
    <div className={`text text_type_main-medium ${styles.feed}`}>
      <h3 className="text text_type_main-large mt-10 mb-4">Лента заказов</h3>
      <div className={styles.body}>
        <section className={`pb-7 ${styles.section}`}>
          <OrderList list={orders} />
        </section>
        <section className={styles.section}>
          <OrderStatistic list={orders} />
        </section>
      </div>
    </div>
  );
};
