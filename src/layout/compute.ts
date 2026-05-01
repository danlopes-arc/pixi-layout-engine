import type { Node } from "@/layout/types/node.ts";
import type { Layout } from "@/layout/types/display.ts";
import type { Position } from "@/layout/types/util.ts";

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

  const width = size.width.base === "auto" ? contentWidth + horizontalPadding : size.width.base;

  const height = size.height.base === "auto" ? contentHeight + verticalPadding : size.height.base;

  return {
    position: offset,
    size: { width, height },
    background,
    children: childLayouts,
  };
}
