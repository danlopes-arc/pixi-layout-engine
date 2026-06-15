import type { Layout, Node } from "@/layout/types";
import type { Position } from "@/layout/types/util.ts";
import type { BaseLength, FractionUnit } from "@/layout/unit.ts";

export type AvailableSize = {
  width: AvailableLength;
  height: AvailableLength;
};

export type AvailableLength = number | "fit";

type FractionMainOption = {
  fractionMainAllocated?: number;
};

export function compute(
  node: Node,
  available: AvailableSize,
  offset: Position = { x: 0, y: 0 },
  fractionMain?: FractionMainOption,
): Layout {
  const { padding, children, background, size } = node.props;

  const horizontalPadding = padding.left + padding.right;
  const verticalPadding = padding.top + padding.bottom;

  const resolvedWidth = resolveLength(size.width.base, available.width);
  const resolvedHeight = resolveResolvedMainHeight({
    heightBase: size.height.base,
    availableHeight: available.height,
    fractionMainAllocated: fractionMain?.fractionMainAllocated,
  });

  const availableWidth = resolveAvailableLength(resolvedWidth, horizontalPadding, available.width);
  const availableHeight = resolveAvailableLength(resolvedHeight, verticalPadding, available.height);

  const contentX = padding.left;

  let childLayouts: Layout[];
  let contentWidth = 0;
  let contentHeight = 0;

  if (
    typeof availableHeight === "number" &&
    children.some((child) => isFractionBase(child.props.size.height.base))
  ) {
    ({ childLayouts, contentWidth, contentHeight } = layoutChildrenWithFractionMainAxis({
      children,
      innerWidthAvail: availableWidth,
      innerHeightAvail: availableHeight,
      contentX,
      paddingTop: padding.top,
    }));
  } else {
    let contentY = padding.top;
    childLayouts = [];
    for (const child of children) {
      const childLayout = compute(
        child,
        { width: availableWidth, height: availableHeight },
        { x: contentX, y: contentY },
      );

      contentWidth = Math.max(contentWidth, childLayout.size.width);
      contentHeight += childLayout.size.height;

      contentY += childLayout.size.height;

      childLayouts.push(childLayout);
    }
  }

  const width = resolvedWidth === "fit" ? contentWidth + horizontalPadding : resolvedWidth;
  const height = resolvedHeight === "fit" ? contentHeight + verticalPadding : resolvedHeight;

  return {
    position: offset,
    size: { width, height },
    background,
    children: childLayouts,
  };
}

function layoutChildrenWithFractionMainAxis(parameters: {
  children: Node[];
  innerWidthAvail: AvailableLength;
  innerHeightAvail: number;
  contentX: number;
  paddingTop: number;
}): { childLayouts: Layout[]; contentWidth: number; contentHeight: number } {
  const { children, innerWidthAvail, innerHeightAvail, contentX, paddingTop } = parameters;

  let usedNonFraction = 0;
  let fractionWeightSum = 0;

  for (const child of children) {
    const heightBase = child.props.size.height.base;
    if (isFractionBase(heightBase)) {
      fractionWeightSum += heightBase.value;
      continue;
    }

    const measuredLayout = compute(
      child,
      { width: innerWidthAvail, height: innerHeightAvail },
      { x: 0, y: 0 },
    );
    usedNonFraction += measuredLayout.size.height;
  }

  const remaining = Math.max(0, innerHeightAvail - usedNonFraction);
  const fractionalDenominator = Math.max(fractionWeightSum, 1);

  let contentY = paddingTop;
  const childLayouts: Layout[] = [];
  let contentWidth = 0;
  let contentHeight = 0;

  for (let index = 0; index < children.length; index++) {
    const child = children[index]!;
    let childLayout: Layout;

    const heightBase = child.props.size.height.base;
    if (isFractionBase(heightBase)) {
      const weight = heightBase.value;
      const allocatedMain = remaining * (weight / fractionalDenominator);
      childLayout = compute(
        child,
        { width: innerWidthAvail, height: innerHeightAvail },
        { x: contentX, y: contentY },
        { fractionMainAllocated: allocatedMain },
      );
    } else {
      childLayout = compute(
        child,
        { width: innerWidthAvail, height: innerHeightAvail },
        { x: contentX, y: contentY },
      );
    }

    contentWidth = Math.max(contentWidth, childLayout.size.width);
    contentHeight += childLayout.size.height;
    contentY += childLayout.size.height;
    childLayouts.push(childLayout);
  }

  return { childLayouts, contentWidth, contentHeight };
}

function resolveResolvedMainHeight(parameters: {
  heightBase: BaseLength;
  availableHeight: AvailableLength;
  fractionMainAllocated?: number;
}): number | "fit" {
  const { heightBase, availableHeight, fractionMainAllocated } = parameters;

  if (heightBase.type === "fraction" && fractionMainAllocated !== undefined) {
    return fractionMainAllocated;
  }

  return resolveLength(heightBase, availableHeight);
}

function isFractionBase(base: BaseLength): base is FractionUnit {
  return base.type === "fraction";
}

function resolveAvailableLength(
  outerLength: number | "fit",
  edgePadding: number,
  available: AvailableLength,
): AvailableLength {
  if (outerLength === "fit") {
    return available;
  }

  return outerLength - edgePadding;
}

function resolveLength(base: BaseLength, available: AvailableLength): number | "fit" {
  switch (base.type) {
    case "fit": {
      return "fit";
    }
    case "pixel": {
      return base.value;
    }
    case "percentage": {
      if (available === "fit") {
        return "fit";
      }

      return (available * base.value) / 100;
    }
    case "fraction": {
      if (available === "fit") {
        return "fit";
      }

      const weight = base.value;

      return (available * weight) / Math.max(weight, 1);
    }
  }
}
