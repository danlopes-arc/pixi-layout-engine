import type { DimensionValue } from "@/layout/unit.ts";

export type Sizing = {
  width: Dimensioning;
  height: Dimensioning;
};

export type Dimensioning = {
  base: DimensionValue;
};

export type Color =
  | "transparent"
  | "black"
  | "white"
  | "red"
  | "green"
  | "blue"
  | "yellow"
  | "gray"
  | "orange"
  | "purple"
  | "pink";

export type Position = {
  x: number;
  y: number;
};

export type SideSpacing = {
  top: number;
  right: number;
  bottom: number;
  left: number;
};

export type Background = {
  color: Color;
};

export type Modifier<T> = (value: T) => T;
