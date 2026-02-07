import { computed } from "vue";
import type { CartItem, CartLineItem, CartQuantities } from "~/types/cart";

const seedItems: CartItem[] = [
  {
    id: 1,
    name: "Square Stickers",
    shape: "square",
    material: "Holographic",
    finish: "Premium matte",
    size: "3x3 cm",
    quantity: 200,
    pricePerUnit: 0.45,
  },
  {
    id: 2,
    name: "Rounded Stickers",
    shape: "rounded",
    material: "Vinyl",
    finish: "Premium gloss",
    size: "4x4 cm",
    quantity: 100,
    pricePerUnit: 0.4,
  },
];

const MIN_QUANTITY = 1;

export const useCart = () => {
  const items = useState<CartItem[]>("cart-items", () => seedItems);
  const quantities = useState<CartQuantities>("cart-quantities", () => ({}));

  if (Object.keys(quantities.value).length === 0) {
    const initial: CartQuantities = {};
    items.value.forEach((item) => {
      initial[item.id] = item.quantity;
    });
    quantities.value = initial;
  }

  const lineItems = computed<CartLineItem[]>(() =>
    items.value.map((item) => {
      const quantity = quantities.value[item.id] ?? item.quantity;
      return {
        ...item,
        quantity,
        lineTotal: item.pricePerUnit * quantity,
      };
    }),
  );

  const count = computed(() => lineItems.value.length);

  const total = computed(() =>
    lineItems.value.reduce((sum, item) => sum + item.lineTotal, 0),
  );

  const updateQuantity = (id: number, delta: number) => {
    const current = quantities.value[id] ?? MIN_QUANTITY;
    const nextValue = Math.max(MIN_QUANTITY, current + delta);
    if (nextValue === quantities.value[id]) return;

    quantities.value[id] = nextValue;
  };

  return {
    items,
    quantities,
    lineItems,
    count,
    total,
    updateQuantity,
  };
};
