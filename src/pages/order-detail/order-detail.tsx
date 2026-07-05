import { OrderDetail } from '@/components/modals/order-detail/order-detail';
import { useGetOrderQuery } from '@/store/api/ordersApi';
import { selectOrderById } from '@/store/modules/orders/orders-slice';
import { Preloader } from '@krgaa/react-developer-burger-ui-components';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

import { Modal } from '@components/modal/modal';
import { useAppSelector } from '@hooks/redux';

import type { RootState } from '@/store';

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

  const orderFromStore = useAppSelector((state: RootState) =>
    selectOrderById(state)(id ?? '')
  );

  const { data, isLoading } = useGetOrderQuery(id ?? '', { skip: !!orderFromStore });

  const order = orderFromStore ?? data?.order ?? null;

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
