import { Order } from '@/components/order/order';
import { useGetHistoryQuery } from '@/store/api/ordersApi';
import { Preloader } from '@krgaa/react-developer-burger-ui-components';
import { Link, Outlet } from 'react-router-dom';

import type { Order as OrderType } from '@/types/orders.ts';

import styles from './orders-page.module.css';

export const OrdersPage = (): React.JSX.Element => {
  const { data, isLoading } = useGetHistoryQuery();

  const orders: OrderType[] = data?.orders ?? [];
  if (isLoading) return <Preloader />;

  return (
    <div className={styles.orders_page}>
      <ul className={styles.list}>
        {!!orders.length &&
          orders.map((order: OrderType) => (
            <li key={order._id} className={styles.item}>
              <Link to={`/profile/orders/${order._id}/`}>
                <Order {...order} statusIsShow={true} />
              </Link>
            </li>
          ))}
      </ul>
      <Outlet context={orders} />
    </div>
  );
};
