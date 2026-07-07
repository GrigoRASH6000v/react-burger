import type { Order } from '@/types/orders';

export type FormattedList = {
  done?: Order[][];
  pending?: Order[][];
  created?: Order[][];
};
