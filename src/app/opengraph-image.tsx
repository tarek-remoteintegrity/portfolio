import { readFileSync } from "node:fs";
import path from "node:path";

import jpeg from "jpeg-js";
import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import { PNG } from "pngjs";

import { personalInfo } from "@/config/personal-info";

const { name, role, tagline, location, site, photo } = personalInfo;

export const alt = `${name.full} — ${role}`;
export const size = { width: 1200, height: 630 };
// JPEG keeps the photo preview small (~80 KB vs ~330 KB as PNG). Some
// messengers, notably WhatsApp, skip link previews with heavy images.
export const contentType = "image/jpeg";

const colors = {
  bg: "#0B0D10",
  surface: "#15191F",
  surface3: "#222831",
  border: "#262B33",
  text: "#F5F5F5",
  muted: "#9299A5",
  subtle: "#6B7280",
  brand: "#6C8CFF",
};

/** Real portrait as a data URL (JPEG/PNG only — what the renderer supports). */
function loadPortrait(): string | null {
  if (photo.isPlaceholder) return null;
  const ext = path.extname(photo.src).toLowerCase();
  const mime = ext === ".png" ? "image/png" : ext === ".jpg" || ext === ".jpeg" ? "image/jpeg" : null;
  if (!mime) return null;
  try {
    const bytes = readFileSync(path.join(process.cwd(), "public", photo.src));
    return `data:${mime};base64,${bytes.toString("base64")}`;
  } catch {
    return null;
  }
}

/**
 * Rendered with Satori, then re-encoded to JPEG. The `"use cache"` boundary
 * lets the result be prerendered at build time and served as a static file;
 * the portrait is bundled for later revalidation via
 * `outputFileTracingIncludes` in next.config.ts.
 */
async function renderJpeg(): Promise<Uint8Array> {
  "use cache";
  cacheLife("max");
  const png = PNG.sync.read(Buffer.from(await renderPng()));
  const encoded = jpeg.encode({ data: png.data, width: png.width, height: png.height }, 86);
  return new Uint8Array(encoded.data);
}

export default async function OpengraphImage() {
  const bytes = await renderJpeg();
  return new Response(new Uint8Array(bytes), { headers: { "Content-Type": contentType } });
}

function renderPng(): Promise<ArrayBuffer> {
  const portrait = loadPortrait();
  const [domainName, ...domainRest] = site.domain.split(".");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "72px 80px",
          background: colors.bg,
          color: colors.text,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            maxWidth: 640,
          }}
        >
          <div style={{ display: "flex", fontSize: 28, letterSpacing: "-0.01em" }}>
            <span>{domainName}</span>
            <span style={{ color: colors.brand }}>.</span>
            <span>{domainRest.join(".")}</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                fontSize: 24,
                color: colors.muted,
                marginBottom: 28,
              }}
            >
              <div style={{ width: 10, height: 10, borderRadius: 999, background: colors.brand }} />
              {role}
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: 76,
                lineHeight: 1.02,
                letterSpacing: "-0.04em",
              }}
            >
              <span style={{ color: colors.muted }}>{name.given}</span>
              <span>{name.family}</span>
            </div>
          </div>

          <div style={{ display: "flex", fontSize: 24, color: colors.subtle }}>
            {`${tagline.replace(/\.$/, "")} · ${location.label}`}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 340,
            height: 425,
            borderRadius: 36,
            border: `2px solid ${colors.border}`,
            background: colors.surface,
            overflow: "hidden",
          }}
        >
          {portrait ? (
            // eslint-disable-next-line @next/next/no-img-element -- rendered by Satori, not the browser
            <img src={portrait} alt="" width={340} height={425} style={{ objectFit: "cover" }} />
          ) : (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 168,
                height: 168,
                borderRadius: 44,
                background: colors.surface3,
                fontSize: 96,
                letterSpacing: "-0.04em",
              }}
            >
              {name.display.charAt(0)}
            </div>
          )}
        </div>
      </div>
    ),
    size,
  ).arrayBuffer();
}
