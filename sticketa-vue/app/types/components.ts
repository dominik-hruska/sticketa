import type { RouteLocationRaw } from "vue-router";

export type ButtonProps = {
  to?: RouteLocationRaw;
  type?: "button" | "submit" | "reset";
  secondary?: boolean;
  remove?: boolean;
  small?: boolean;
  invalid?: boolean;
  disabled?: boolean;
  detail?: boolean;
  detailIconSrc?: string;
  detailIconSvg?: string;
  detailIconAlt?: string;
};

export type ProductLink = {
  title: string;
  image: string;
  to: RouteLocationRaw;
};

export type GuideLink = {
  title: string;
  to: RouteLocationRaw;
};

export type CallToActionProps = {
  titleLine1: string;
  titleLine2: string;
  description?: string;
  btnText: string;
  btnLink: string;
};

export type HowItWorksStepProps = {
  title: string;
  description: string;
  image: string;
};

export type ShapeVariant = "square" | "rectangle" | "oval" | "circle" | "all";

export type BlockShapeProps = {
  shape?: ShapeVariant;
  square?: boolean;
  rectangle?: boolean;
  oval?: boolean;
  circle?: boolean;
  all?: boolean;
  title?: string;
  description?: string;
  priceText?: string;
};

export type ProductSelectionOption = {
  label: string;
  iconSrc?: string;
  iconSvg?: string;
  iconAlt?: string;
};

export type ProductSelectionGroup = {
  title: string;
  options: ProductSelectionOption[];
};

export type ProductGalleryPlaceholder = {
  size: "large" | "square";
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type FaqItemProps = {
  item: FaqItem;
  index: number;
  open: boolean;
};

export type FaqItemEmits = {
  (event: "toggle", index: number): void;
};

export type ModalProps = {
  open: boolean;
  labelledBy?: string;
};

export type ModalEmits = {
  (event: "close"): void;
};

export type AuthModalProps = {
  open: boolean;
};

export type AuthModalEmits = {
  (event: "close"): void;
};

export type AtomTextInputProps = {
  modelValue?: string;
  label: string;
  type?: string;
  placeholder?: string;
  name?: string;
  autocomplete?: string;
  id?: string;
};

export type AtomTextInputEmits = {
  (event: "update:modelValue", value: string): void;
};

export type AtomRadioButtonProps = {
  modelValue?: string | number;
  value: string | number;
  name?: string;
  id?: string;
  disabled?: boolean;
};

export type AtomRadioButtonEmits = {
  (event: "update:modelValue", value: string | number): void;
};

export type AtomCheckboxProps = {
  modelValue?: boolean;
  label?: string;
  id?: string;
  name?: string;
};

export type AtomCheckboxEmits = {
  (event: "update:modelValue", value: boolean): void;
};

export type SummaryRowProps = {
  label?: string;
  value?: string;
  valueClass?: string;
};

export type OrderSectionHeaderProps = {
  title: string;
  icon: string;
};

export type ProfileCardHeaderProps = {
  title: string;
  icon: string;
  compact?: boolean;
  isEditing?: boolean;
  editable?: boolean;
  editLabel?: string;
};

export type ProfileCardHeaderEmits = {
  (event: "edit"): void;
};

export type ProfileEditActionsProps = {
  saveDisabled?: boolean;
  saveLabel?: string;
  cancelLabel?: string;
};

export type ProfileEditActionsEmits = {
  (event: "save"): void;
  (event: "cancel"): void;
};
