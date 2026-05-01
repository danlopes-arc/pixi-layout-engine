import type { Layout } from "@/layout/types/display.ts";
import type { Position } from "@/layout/types/util.ts";
import { Container, Graphics } from "pixi.js";

export function toPixiContainer(layout: Layout, offset: Position = { x: 0, y: 0 }): Container {
  const container = new Container();

  container.position.set(layout.position.x + offset.x, layout.position.y + offset.y);

  container.addChild(
    new Graphics()
      .rect(0, 0, layout.size.width, layout.size.height)
      .fill({ color: layout.background.color }),
  );

  for (const childLayout of layout.children) {
    container.addChild(toPixiContainer(childLayout));
  }

  return container;
}
