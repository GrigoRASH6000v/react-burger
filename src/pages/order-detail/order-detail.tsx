import { OrderDetail } from '@/components/modals/order-detail/order-detail';
import { useGetOrderQuery } from '@/store/api/ordersApi';
import { Preloader } from '@krgaa/react-developer-burger-ui-components';
import { useLocation, useNavigate, useParams, useOutletContext } from 'react-router-dom';

import { Modal } from '@components/modal/modal';

import type { Order } from '@/types/orders';

export const OrderDetailPage = (): React.JSX.Element | null => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const parentRoute = location.pathname
    .split('/')
    .filter(Boolean)
    .slice(0, -1)
    .join('/');

  const from = (location.state as { from?: string })?.from ?? `/${parentRoute}`;

  const navigate = useNavigate();
  const { orders } = useOutletContext<{ orders: Order[] }>();

  const orderFromContext = orders?.length ? orders.find((el) => el._id === id) : null;

  const { data, isLoading } = useGetOrderQuery(id ?? '', { skip: !!orderFromContext });

  const order = orderFromContext ?? data?.order ?? null;

  const handleClose = (): void => {
    void navigate(from);
  };

  if (!order) {
    return null;
  }

  if (isLoading) return <Preloader />;
  return (
    <Modal
      title={`#${order.number}`}
      titleClass="text text_type_digits-default"
      onClose={handleClose}
    >
      <OrderDetail {...order} />
    </Modal>
  );
};
