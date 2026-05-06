export type None = {
  type: "none";
};

export type RootUnit = {
  type: "root";
  value: number;
};

export type FractionUnit = {
  type: "fraction";
  value: number;
};

export type PixelUnit = {
  type: "pixel";
  value: number;
};

export type Fit = {
  type: "fit";
};

export type DimensionValue = PixelUnit | Fit;

export type BoundingValue = PixelUnit | None;

export function none(): None {
  return { type: "none" };
}

export function rem(value: number): RootUnit {
  return { type: "root", value };
}

export function fr(value: number): FractionUnit {
  return { type: "fraction", value };
}

export function px(value: number): PixelUnit {
  return { type: "pixel", value };
}

export function fit(): Fit {
  return { type: "fit" };
}
