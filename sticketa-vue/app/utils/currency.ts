export const CURRENCY_SYMBOL = "€";

export const formatPrice = (value: number) =>
  `${CURRENCY_SYMBOL}${value.toFixed(2)}`;
