"use client";

import { SITE } from "@/lib/site";

/** Draws a 1080×1350 score card and shares it (Web Share with a file) or downloads it. */
export async function shareScore(opts: { test: string; score: string; unit: string; line: string }): Promise<"shared" | "downloaded" | "failed"> {
  const c = document.createElement("canvas");
  c.width = 1080;
  c.height = 1350;
  const g = c.getContext("2d");
  if (!g) return "failed";
  await document.fonts.ready;
  g.fillStyle = "#0a0a0a";
  g.fillRect(0, 0, 1080, 1350);
  const glow = g.createRadialGradient(540, 420, 40, 540, 420, 700);
  glow.addColorStop(0, "rgba(177,18,38,0.55)");
  glow.addColorStop(1, "rgba(177,18,38,0)");
  g.fillStyle = glow;
  g.fillRect(0, 0, 1080, 1350);
  // mark
  [64, 45, 26].forEach((w, i) => {
    g.fillStyle = i === 0 ? "#b11226" : "#efefef";
    g.beginPath();
    g.roundRect(96, 98 + i * 19, w, 15, 7.5);
    g.fill();
  });
  g.fillStyle = "#efefef";
  g.font = '500 44px "Epilogue", system-ui, sans-serif';
  g.fillText("Zapreflex", 190, 140);
  g.fillStyle = "#8c8c8c";
  g.font = '400 44px "Epilogue", system-ui, sans-serif';
  g.fillText(opts.test, 96, 470);
  g.fillStyle = "#efefef";
  g.font = '500 260px "Epilogue", system-ui, sans-serif';
  g.fillText(opts.score, 88, 740);
  g.fillStyle = "#e0283f";
  g.font = '500 64px "JetBrains Mono", ui-monospace, monospace';
  g.fillText(opts.unit, 96, 840);
  g.fillStyle = "#efefef";
  g.font = '400 46px "Epilogue", system-ui, sans-serif';
  wrap(g, opts.line, 96, 980, 880, 60);
  g.fillStyle = "#8c8c8c";
  g.font = '400 40px "Epilogue", system-ui, sans-serif';
  g.fillText(`Beat it at ${SITE.url.replace(/^https?:\/\//, "")}`, 96, 1250);

  const blob: Blob | null = await new Promise((r) => c.toBlob(r, "image/png"));
  if (!blob) return "failed";
  const file = new File([blob], `zapreflex-${opts.test.toLowerCase().replace(/\s+/g, "-")}.png`, { type: "image/png" });
  const text = `${opts.line} Can you beat it? ${SITE.url}`;
  try {
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file], text, title: `My ${opts.test} score` });
      return "shared";
    }
  } catch (e) {
    if ((e as DOMException)?.name === "AbortError") return "failed";
  }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = file.name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  return "downloaded";
}

function wrap(g: CanvasRenderingContext2D, text: string, x: number, y: number, max: number, lh: number) {
  const words = text.split(" ");
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (g.measureText(test).width > max && line) {
      g.fillText(line, x, y);
      line = w;
      y += lh;
    } else line = test;
  }
  if (line) g.fillText(line, x, y);
}
