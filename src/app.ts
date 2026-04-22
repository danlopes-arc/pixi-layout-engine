import { Application } from "pixi.js";

export async function setupApp(element: HTMLElement): Promise<void> {
  const app = new Application();

  await app.init({
    background: "#1099bb",
    resizeTo: window,
    autoDensity: true,
    resolution: window.devicePixelRatio,
  });

  element.appendChild(app.canvas);
}
