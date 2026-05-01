import type { Background, SideSpacing, Sizing } from "@/layout/types/util.ts";

export type BoxNode = {
  type: "box";
  props: BoxProps;
};

export type BoxProps = {
  padding: SideSpacing;
  children: Node[];
  background: Background;
  size: Sizing;
};

export type Node = BoxNode;
