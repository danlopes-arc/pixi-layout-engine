import type { Layout, Node } from "@/layout/types";
import type { Position } from "@/layout/types/util.ts";
import type { BaseLength } from "@/layout/unit.ts";

export type AvailableSize = {
  width: AvailableLength;
  height: AvailableLength;
};

export type AvailableLength = number | "fit";

export function compute(
  node: Node,
  available: AvailableSize,
  offset: Position = { x: 0, y: 0 },
): Layout {
  const { padding, children, background, size } = node.props;

  const horizontalPadding = padding.left + padding.right;
  const verticalPadding = padding.top + padding.bottom;

  const resolvedWidth = resolveLength(size.width.base, available.width);
  const resolvedHeight = resolveLength(size.height.base, available.height);

  const availableWidth = resolveAvailableLength(resolvedWidth, horizontalPadding, available.width);
  const availableHeight = resolveAvailableLength(resolvedHeight, verticalPadding, available.height);

  const contentX = padding.left;
  let contentY = padding.top;

  const childLayouts: Layout[] = [];

  let contentWidth = 0;
  let contentHeight = 0;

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

  const width = resolvedWidth === "fit" ? contentWidth + horizontalPadding : resolvedWidth;
  const height = resolvedHeight === "fit" ? contentHeight + horizontalPadding : resolvedHeight;

  return {
    position: offset,
    size: { width, height },
    background,
    children: childLayouts,
  };
}

function resolveAvailableLength(
  outerLength: number | "fit",
  padding: number,
  available: AvailableLength,
): AvailableLength {
  if (outerLength === "fit") {
    return available;
  }

  return outerLength - padding;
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
  }
}
