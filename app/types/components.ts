import type { RouteLocationRaw } from "vue-router";

export type ButtonProps = {
  to?: RouteLocationRaw;
  type?: "button" | "submit" | "reset";
  secondary?: boolean;
  small?: boolean;
};

export type CallToActionProps = {
  titleLine1: string;
  titleLine2: string;
  description?: string;
  btnText: string;
  btnLink: string;
};

export type HowItWorksStep = {
  title: string;
  description: string;
  image: string;
};

export type BlockShapeProps = {
  shape?: "square" | "rectangle" | "oval" | "circle" | "all";
  square?: boolean;
  rectangle?: boolean;
  oval?: boolean;
  circle?: boolean;
  all?: boolean;
  title?: string;
  description?: string;
  priceText?: string;
};
