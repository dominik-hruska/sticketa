export type CheckoutItem = {
  id: number;
  name: string;
  material: string;
  finish: string;
  size: string;
  quantity: number;
  price: number;
};

export type CheckoutStep = {
  id: number;
  name: string;
};

export type DeliveryOption = {
  id: string;
  title: string;
  description: string;
  time: string;
  price: number;
  badge?: string;
  linkLabel?: string;
  icon: string;
  iconAlt: string;
};

export type DeliveryGroup = {
  id: string;
  title?: string;
  options: DeliveryOption[];
};

export type PaymentBadge = {
  src: string;
  alt: string;
};

export type PaymentOption = {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  badges: PaymentBadge[];
};

export type CheckoutContactForm = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

export type CheckoutBillingForm = {
  company: string;
  street: string;
  city: string;
  zip: string;
  country: string;
};

export type CheckoutField<T extends string> = {
  key: T;
  label: string;
  placeholder?: string;
  type?: string;
  autocomplete?: string;
};

export type CheckoutFieldGroup<T extends string> = {
  id: string;
  columns?: "single" | "thirds";
  fields: CheckoutField<T>[];
};
