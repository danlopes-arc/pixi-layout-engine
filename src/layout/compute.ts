import type { Layout, Node } from "@/layout/types";
import type { Position } from "@/layout/types/util.ts";
import type { DimensionValue } from "@/layout/unit.ts";

export function compute(node: Node, offset: Position = { x: 0, y: 0 }): Layout {
  const { padding, children, background, size } = node.props;

  const horizontalPadding = padding.left + padding.right;
  const verticalPadding = padding.top + padding.bottom;

  const contentX = padding.left;
  let contentY = padding.top;

  const childLayouts: Layout[] = [];

  let contentWidth = 0;
  let contentHeight = 0;

  for (const child of children) {
    const childLayout = compute(child, { x: contentX, y: contentY });

    contentWidth = Math.max(contentWidth, childLayout.size.width);
    contentHeight += childLayout.size.height;

    contentY += childLayout.size.height;

    childLayouts.push(childLayout);
  }

  const width = resolveDimension(size.width.base, contentWidth, horizontalPadding);

  const height = resolveDimension(size.height.base, contentHeight, verticalPadding);

  return {
    position: offset,
    size: { width, height },
    background,
    children: childLayouts,
  };
}

function resolveDimension(
  baseDimension: DimensionValue,
  contentDimension: number,
  padding: number,
): number {
  if (baseDimension.type === "fit") {
    return contentDimension + padding;
  }

  return baseDimension.value;
}
