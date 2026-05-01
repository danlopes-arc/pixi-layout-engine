import { backgroundColor, Box, children, height, paddingAll, width } from "@/layout/box.ts";
import { compute } from "@/layout/compute.ts";
import { toPixiContainer } from "@/layout/render-pixi.ts";
import { Application } from "pixi.js";
import type { Node } from "@/layout/types/node.ts";

export async function setupApp(element: HTMLElement): Promise<void> {
  const application = new Application();

  await application.init({
    background: "#1099bb",
    resizeTo: window,
    autoDensity: true,
    resolution: window.devicePixelRatio,
  });

  element.appendChild(application.canvas);

  const layout = compute(createNodeTree());

  const container = toPixiContainer(layout, { x: 48, y: 48 });

  application.stage.addChild(container);
}

function createNodeTree(): Node {
  return Box(
    paddingAll(40),
    width(520),
    backgroundColor("white"),
    children(
      Box(
        paddingAll(28),
        backgroundColor("gray"),
        children(
          Box(backgroundColor("red"), paddingAll(18), width(420), height(56)),
          Box(backgroundColor("green"), paddingAll(18), width(360), height(56)),
          Box(backgroundColor("blue"), paddingAll(18), width(460), height(72)),
          Box(
            backgroundColor("orange"),
            paddingAll(20),
            width(440),
            children(
              Box(
                paddingAll(14),
                width(260),
                height(88),
                backgroundColor("purple"),
                children(Box(paddingAll(10), width(120), height(44), backgroundColor("pink"))),
              ),
            ),
          ),
        ),
      ),
    ),
  );
}
