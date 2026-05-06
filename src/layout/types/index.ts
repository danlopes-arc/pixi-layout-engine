import type { Size } from "pixi.js";
import type { Background, Position } from "@/layout/types/util.ts";
import type { BoxNode } from "@/layout/box.ts";

export type BoxLayout = {
  position: Position;
  size: Size;
  background: Background;
  children: Layout[];
};

export type Layout = BoxLayout;

export type Node = BoxNode;
