import type React from "react";

/** يحوّل قيمة البؤرة المحفوظة («30% 40%» أو «center» أو «top left»…) إلى نسبتين. */
export function parseFocus(value?: string): { x: number; y: number } {
  const keywords: Record<string, number> = { left: 0, top: 0, center: 50, right: 100, bottom: 100 };
  const parts = (value || "center").trim().split(/\s+/);
  let x = 50, y = 50;
  if (parts.length === 2 && parts.every((p) => p.endsWith("%"))) {
    x = parseFloat(parts[0]); y = parseFloat(parts[1]);
  } else {
    for (const p of parts) {
      if (p === "left" || p === "right") x = keywords[p];
      else if (p === "top" || p === "bottom") y = keywords[p];
    }
  }
  const clamp = (n: number) => (Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : 50);
  return { x: clamp(x), y: clamp(y) };
}

/** نمط عرض الصورة حسب البؤرة والتكبير — يُستعمل في الموقع والمعاينات معاً. */
export function focusStyle(position?: string, zoom?: number): React.CSSProperties {
  const { x, y } = parseFocus(position);
  const scale = Math.max(1, (zoom ?? 100) / 100);
  return { objectPosition: `${x}% ${y}%`, transformOrigin: `${x}% ${y}%`, "--img-zoom": scale } as React.CSSProperties;
}

