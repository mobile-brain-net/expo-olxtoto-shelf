import { shelfTheme } from "../theme/shelfTheme";
import { SHELF_JARS, shelfCountLine, type ShelfJarId } from "./shelfJars";

function escapeShelfPage(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function renderShelfPage(placedIds: readonly ShelfJarId[]): string {
  const placed = new Set(placedIds);
  const rows = SHELF_JARS.map((jar) => {
    const state = placed.has(jar.id) ? "On the shelf" : "Down";
    return `<li><span>${escapeShelfPage(jar.name)}</span><em>${state}</em></li>`;
  }).join("");

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>
  body { margin: 0; padding: 24px 20px 48px; background: ${shelfTheme.field}; color: ${shelfTheme.pale}; font-family: sans-serif; }
  h1 { font-size: 28px; margin: 0 0 8px; }
  .lead { color: ${shelfTheme.accent}; font-size: 16px; margin: 0; }
  ul { list-style: none; padding: 0; margin: 16px 0 0; }
  li { padding: 12px 0; border-top: 1px solid rgba(255,210,0,0.3); font-size: 18px; font-weight: 700; }
  em { font-style: normal; display: block; margin-top: 2px; color: ${shelfTheme.accent}; font-size: 14px; font-weight: 600; }
</style>
</head>
<body>
  <h1>The shelf</h1>
  <p class="lead">${escapeShelfPage(shelfCountLine(placedIds.length))}</p>
  <ul>${rows}</ul>
</body>
</html>`;
}
