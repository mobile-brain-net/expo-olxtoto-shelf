export const SHELF_JAR_IDS = ["honey", "salt", "grain", "oil"] as const;

export type ShelfJarId = (typeof SHELF_JAR_IDS)[number];

export type ShelfJar = {
  id: ShelfJarId;
  name: string;
  body: string;
  lid: string;
  detail: string;
  /** Lip belongs to the oil silhouette. Grain dots appear only once the jar is up. */
  strokeDetail: boolean;
};

export const SHELF_JARS: readonly ShelfJar[] = [
  {
    id: "honey",
    name: "Honey",
    body: "#FFD200",
    lid: "#A87400",
    detail: "#FFD200",
    strokeDetail: false,
  },
  {
    id: "salt",
    name: "Salt",
    body: "#F7F1DC",
    lid: "#D9CFAE",
    detail: "#F7F1DC",
    strokeDetail: false,
  },
  {
    id: "grain",
    name: "Grain",
    body: "#E6A317",
    lid: "#6E4510",
    detail: "#8A4E0C",
    strokeDetail: false,
  },
  {
    id: "oil",
    name: "Oil",
    body: "#B87400",
    lid: "#8C5A00",
    detail: "#FFD200",
    strokeDetail: true,
  },
];

const COUNT_WORDS = ["No", "One", "Two", "Three", "Four"] as const;

export function isShelfJarId(value: unknown): value is ShelfJarId {
  return typeof value === "string" && (SHELF_JAR_IDS as readonly string[]).includes(value);
}

/** First open has honey on the shelf. A saved empty list stays empty. */
export function readShelfJars(raw: string | null): ShelfJarId[] {
  if (raw == null) {
    return ["honey"];
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return ["honey"];
    }
    const known = new Set(parsed.filter(isShelfJarId));
    return SHELF_JAR_IDS.filter((id) => known.has(id));
  } catch {
    return ["honey"];
  }
}

export function shelfCountLine(count: number): string {
  const safe = Math.max(0, Math.min(4, count));
  if (safe === 1) {
    return "One jar is on the shelf";
  }
  const word = COUNT_WORDS[safe] ?? "No";
  if (safe === 0) {
    return "No jars are on the shelf";
  }
  return `${word} jars are on the shelf`;
}
