export type Statuses = 'done' | 'created' | 'pending';

export type Order = {
  _id: string;
  ingredients: string[];
  status: Statuses;
  name: string;
  createdAt: string;
  updatedAt: string;
  number: number;
  statusIsShow: boolean;
};
