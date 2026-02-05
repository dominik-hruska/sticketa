export type CartItem = {
  id: number;
  name: string;
  shape: string;
  material: string;
  finish: string;
  size: string;
  quantity: number;
  pricePerUnit: number;
};

export type CartLineItem = CartItem & {
  lineTotal: number;
};

export type CartQuantities = Record<number, number>;
