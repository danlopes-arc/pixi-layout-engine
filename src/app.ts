import { backgroundColor, Box, children, height, paddingAll, width } from "@/layout/box.ts";
import { percent, px } from "@/layout/unit.ts";
import { compute } from "@/layout/compute.ts";
import { toPixiContainer } from "@/layout/render-pixi.ts";
import { Application } from "pixi.js";
import type { Node } from "@/layout/types";

export async function setupApp(element: HTMLElement): Promise<void> {
  const application = new Application();

  await application.init({
    background: "#1099bb",
    resizeTo: window,
    autoDensity: true,
    resolution: window.devicePixelRatio,
  });

  element.appendChild(application.canvas);

  const layout = compute(
    createNodeTree(),
    {
      width: application.renderer.width,
      height: application.renderer.height,
    },
    { x: 0, y: 0 },
  );

  const container = toPixiContainer(layout, { x: 48, y: 48 });

  application.stage.addChild(container);
}

function createNodeTree(): Node {
  return Box(
    paddingAll(40),
    width(px(520)),
    backgroundColor("white"),
    children(
      Box(
        paddingAll(28),
        backgroundColor("gray"),
        children(
          Box(backgroundColor("red"), paddingAll(18), width(px(420)), height(px(56))),
          Box(backgroundColor("green"), paddingAll(18), width(px(360)), height(px(56))),
          Box(backgroundColor("blue"), paddingAll(18), width(px(460)), height(px(72))),
          Box(
            backgroundColor("orange"),
            paddingAll(20),
            width(px(440)),
            children(
              Box(
                paddingAll(14),
                width(px(260)),
                height(px(88)),
                backgroundColor("purple"),
                children(
                  Box(
                    paddingAll(10),
                    width(percent(75)),
                    height(percent(50)),
                    backgroundColor("pink"),
                  ),
                  Box(
                    paddingAll(10),
                    width(percent(50)),
                    height(percent(25)),
                    backgroundColor("gray"),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    ),
  );
}
