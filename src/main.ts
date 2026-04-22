import "@/style.css";
import { setupApp } from "@/app.ts";

const container = document.querySelector<HTMLDivElement>("#app")!;

void setupApp(container);
