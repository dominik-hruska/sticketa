import type { RouteLocationRaw } from "vue-router";

export type ButtonProps = {
  to?: RouteLocationRaw;
  type?: "button" | "submit" | "reset";
  secondary?: boolean;
  small?: boolean;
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
