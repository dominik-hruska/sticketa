export type OrderConfirmationItem = {
  id: number;
  name: string;
  material: string;
  finish: string;
  size: string;
  quantity: number;
  price: number;
};

export type OrderDetailCartItem = OrderConfirmationItem;

export type OrderDetailInfoLine = {
  value: string;
  tone?: "primary" | "muted";
  spacedTop?: boolean;
};

export type OrderDetailInfoStatus = {
  label: string;
  value: string;
  success?: boolean;
};

export type OrderDetailInfoCard = {
  id: string;
  title: string;
  icon: string;
  lines: OrderDetailInfoLine[];
  compact?: boolean;
  status?: OrderDetailInfoStatus;
};

export type OrderDetailPriceRow = {
  label: string;
  value: string;
  spaced?: boolean;
  success?: boolean;
};
