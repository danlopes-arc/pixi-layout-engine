import type { BoxNode, BoxProps, Node } from "@/layout/types/node.ts";
import type { Color, Modifier, SideSpacing, WithAuto } from "@/layout/types/util.ts";

export function Box(...modifiers: Modifier<BoxProps>[]): BoxNode {
  const defaults: BoxProps = {
    padding: { top: 0, right: 0, bottom: 0, left: 0 },
    children: [],
    background: { color: "transparent" },
    size: {
      width: { base: "auto" },
      height: { base: "auto" },
    },
  };

  return { type: "box", props: modifiers.reduce((result, modifier) => modifier(result), defaults) };
}

export function padding(padding: SideSpacing): Modifier<BoxProps> {
  return (props) => ({
    ...props,
    padding,
  });
}

export function paddingAll(value: number): Modifier<BoxProps> {
  return padding({ top: value, right: value, bottom: value, left: value });
}

export function paddingX(value: number): Modifier<BoxProps> {
  return (props) => ({
    ...props,
    padding: {
      ...props.padding,
      left: value,
      right: value,
    },
  });
}

export function paddingY(value: number): Modifier<BoxProps> {
  return (props) => ({
    ...props,
    padding: {
      ...props.padding,
      top: value,
      bottom: value,
    },
  });
}

export function paddingTop(value: number): Modifier<BoxProps> {
  return (props) => ({
    ...props,
    padding: {
      ...props.padding,
      top: value,
    },
  });
}

export function paddingRight(value: number): Modifier<BoxProps> {
  return (props) => ({
    ...props,
    padding: {
      ...props.padding,
      right: value,
    },
  });
}

export function paddingBottom(value: number): Modifier<BoxProps> {
  return (props) => ({
    ...props,
    padding: {
      ...props.padding,
      bottom: value,
    },
  });
}

export function paddingLeft(value: number): Modifier<BoxProps> {
  return (props) => ({
    ...props,
    padding: {
      ...props.padding,
      left: value,
    },
  });
}

export function backgroundColor(color: Color): Modifier<BoxProps> {
  return (props) => ({
    ...props,
    background: { ...props.background, color },
  });
}

export function children(...children: Node[]): Modifier<BoxProps> {
  return (props) => ({
    ...props,
    children,
  });
}

export function width(base: WithAuto<number>): Modifier<BoxProps> {
  return (props) => ({
    ...props,
    size: {
      ...props.size,
      width: { ...props.size.width, base },
    },
  });
}

export function height(base: WithAuto<number>): Modifier<BoxProps> {
  return (props) => ({
    ...props,
    size: {
      ...props.size,
      height: { ...props.size.height, base },
    },
  });
}
