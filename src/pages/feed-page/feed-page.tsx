import { OrderList } from '@/components/order-list/order-list';
import { useGetOrdersQuery } from '@/store/api/ordersApi';
import { Preloader } from '@krgaa/react-developer-burger-ui-components';
import { Outlet } from 'react-router-dom';

import { OrderStatistic } from '@components/order-statistic/order-statistic.tsx';

import type { Order } from '@/types/orders';

import styles from './feed-page.module.css';

export const FeedPage = (): React.JSX.Element => {
  const { data, isLoading } = useGetOrdersQuery();
  const orders: Order[] = data?.orders ?? [];
  const totalOrders: number = data?.total ?? 0;
  const totalOrdersToday: number = data?.totalToday ?? 0;

  return (
    <div className={`text text_type_main-medium ${styles.feed}`}>
      <h3 className="text text_type_main-large mt-10 mb-4">Лента заказов</h3>
      <div className={styles.body}>
        {isLoading ? (
          <Preloader />
        ) : (
          <>
            <section className={`pb-7 ${styles.section}`}>
              <OrderList list={orders} />
            </section>
            <section className={styles.section}>
              <OrderStatistic
                list={orders}
                total={totalOrders}
                totalToday={totalOrdersToday}
              />
            </section>
          </>
        )}
      </div>
      <Outlet context={{ orders }} />
    </div>
  );
};
