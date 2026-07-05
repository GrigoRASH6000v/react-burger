import { Order } from '@/components/order/order';
import { useAppSelector } from '@/hooks/redux';
import { selectOrders } from '@/store/modules/orders/orders-slice';
import { Link } from 'react-router-dom';

import type { Order as OrderType } from '@/types/orders.ts';

import styles from './orders-page.module.css';

export const OrdersPage = (): React.JSX.Element => {
  const orders: OrderType[] = useAppSelector(selectOrders);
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
    </div>
  );
};
