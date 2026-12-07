import { Skia, type SkPath } from "@shopify/react-native-skia";

import { SHELF_JARS, type ShelfJarId } from "./shelfJars";

type PathBuilder = ReturnType<typeof Skia.PathBuilder.Make>;

export type ShelfJarDraw = {
  id: ShelfJarId;
  onShelf: boolean;
  body: SkPath;
  lid: SkPath;
  detail: SkPath | null;
  bodyColor: string;
  lidColor: string;
  detailColor: string;
  strokeDetail: boolean;
};

export type ShelfScene = {
  frame: SkPath;
  jars: ShelfJarDraw[];
};

function addRoundRect(path: PathBuilder, x: number, y: number, w: number, h: number, r: number) {
  const radius = Math.max(0, Math.min(r, w / 2, h / 2));
  path.moveTo(x + radius, y);
  path.lineTo(x + w - radius, y);
  path.quadTo(x + w, y, x + w, y + radius);
  path.lineTo(x + w, y + h - radius);
  path.quadTo(x + w, y + h, x + w - radius, y + h);
  path.lineTo(x + radius, y + h);
  path.quadTo(x, y + h, x, y + h - radius);
  path.lineTo(x, y + radius);
  path.quadTo(x, y, x + radius, y);
  path.close();
}

function honeyParts(path: PathBuilder, lid: PathBuilder, cx: number, base: number, s: number) {
  addRoundRect(path, cx - 36 * s, base - 70 * s, 72 * s, 70 * s, 16 * s);
  addRoundRect(lid, cx - 29 * s, base - 84 * s, 58 * s, 14 * s, 4 * s);
}

function saltParts(path: PathBuilder, lid: PathBuilder, cx: number, base: number, s: number) {
  addRoundRect(path, cx - 18 * s, base - 150 * s, 36 * s, 150 * s, 8 * s);
  addRoundRect(lid, cx - 16 * s, base - 162 * s, 32 * s, 12 * s, 3 * s);
}

function grainParts(
  path: PathBuilder,
  lid: PathBuilder,
  detail: PathBuilder,
  cx: number,
  base: number,
  s: number,
) {
  addRoundRect(path, cx - 33 * s, base - 108 * s, 66 * s, 108 * s, 24 * s);
  addRoundRect(lid, cx - 24 * s, base - 122 * s, 48 * s, 14 * s, 3 * s);
  const dots = [
    [-14, -78],
    [2, -70],
    [16, -86],
    [-6, -48],
    [12, -42],
  ];
  for (const [dx, dy] of dots) {
    detail.addCircle(cx + dx * s, base + dy * s, 3.2 * s);
  }
}

function oilParts(
  path: PathBuilder,
  lid: PathBuilder,
  detail: PathBuilder,
  cx: number,
  base: number,
  s: number,
) {
  addRoundRect(path, cx - 30 * s, base - 86 * s, 60 * s, 86 * s, 22 * s);
  addRoundRect(lid, cx - 9 * s, base - 124 * s, 18 * s, 40 * s, 4 * s);
  addRoundRect(detail, cx - 16 * s, base - 136 * s, 32 * s, 12 * s, 3 * s);
}

function jarPaths(id: ShelfJarId, cx: number, base: number, s: number) {
  const body = Skia.PathBuilder.Make();
  const lid = Skia.PathBuilder.Make();
  const detail = Skia.PathBuilder.Make();
  if (id === "honey") {
    honeyParts(body, lid, cx, base, s);
  } else if (id === "salt") {
    saltParts(body, lid, cx, base, s);
  } else if (id === "grain") {
    grainParts(body, lid, detail, cx, base, s);
  } else {
    oilParts(body, lid, detail, cx, base, s);
  }
  return {
    body: body.build(),
    lid: lid.build(),
    detail: id === "grain" || id === "oil" ? detail.build() : null,
  };
}

export function buildShelfScene(placedIds: readonly ShelfJarId[], width: number): ShelfScene {
  const frame = Skia.PathBuilder.Make();
  const plankTop = 248;
  const plankH = 22;
  addRoundRect(frame, 8, 64, 12, 250, 3);
  addRoundRect(frame, width - 20, 64, 12, 250, 3);
  addRoundRect(frame, 8, plankTop, width - 16, plankH, 4);
  addRoundRect(frame, 26, plankTop + plankH, 18, 32, 2);
  addRoundRect(frame, width - 44, plankTop + plankH, 18, 32, 2);

  const left = 24;
  const col = (width - 48) / SHELF_JARS.length;
  const scale = Math.min(1, (col - 8) / 78);
  const placed = new Set(placedIds);

  const jars: ShelfJarDraw[] = SHELF_JARS.map((jar, index) => {
    const cx = left + col * index + col / 2;
    const parts = jarPaths(jar.id, cx, plankTop + 2, scale);
    return {
      id: jar.id,
      onShelf: placed.has(jar.id),
      body: parts.body,
      lid: parts.lid,
      detail: parts.detail,
      bodyColor: jar.body,
      lidColor: jar.lid,
      detailColor: jar.detail,
      strokeDetail: jar.strokeDetail,
    };
  });

  return { frame: frame.build(), jars };
}
