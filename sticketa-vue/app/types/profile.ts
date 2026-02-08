export type ProfileTab = "orders" | "settings";

export type ProfileEditSection =
  | "personal"
  | "shipping"
  | "billing"
  | "password";

export type OrderStatusVariant = "production" | "delivered";

export type ProfileOrderItem = {
  id: string;
  date: string;
  status: string;
  statusVariant: OrderStatusVariant;
  total: number;
  thumbnails: number;
};

export type PersonalInfo = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

export type AddressInfo = {
  fullName: string;
  street: string;
  city: string;
  country: string;
};

export type BillingInfo = AddressInfo & {
  sameAsShipping: boolean;
};

export type PasswordForm = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};

export type PasswordMeta = {
  lastChanged: string;
};
