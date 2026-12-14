import {
  AppWindow, ArrowUpWideNarrow, BrickWall, Columns3, Crown, Grid3x3, KeyRound, Lamp, Layers, PaintRoller, PanelsTopLeft, RectangleHorizontal, Tv, Waves,
} from "lucide-react";
import type { IconKey } from "@/types/content";

const ICONS = {
  wall: BrickWall,
  ceiling: PanelsTopLeft,
  layers: Layers,
  tv: Tv,
  slats: Columns3,
  acoustic: Grid3x3,
  stretch: Waves,
  paint: PaintRoller,
  key: KeyRound,
  crown: Crown,
  light: Lamp,
  arch: AppWindow,
  grid: ArrowUpWideNarrow,
  panel: RectangleHorizontal,
} satisfies Record<IconKey, unknown>;

export function ServiceIcon({ name, className }: { name: IconKey; className?: string }) {
  const Icon = ICONS[name];
  return <Icon aria-hidden="true" strokeWidth={1.6} className={className} />;
}
