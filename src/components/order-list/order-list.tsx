import { Order } from '@/components/order/order';
import { Link } from 'react-router-dom';

import type { Order as OrderType } from '@/types/orders';

import styles from './order-list.module.css';

export const OrderList = ({ list }: { list: OrderType[] }): React.JSX.Element => {
  return (
    <ul className={`custom-scroll pr-3 ${styles.list}`}>
      {!!list.length &&
        list.map((order: OrderType) => (
          <li key={order._id} className={styles.item}>
            <Link to={`/feed/${order._id}/`}>
              <Order {...order} />
            </Link>
          </li>
        ))}
    </ul>
  );
};
