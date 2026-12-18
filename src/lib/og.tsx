import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Font files never change between deploys, so read them once and cache. */
async function loadFonts() {
  "use cache";
  cacheLife("max");
  // Base64 strings survive the cache's serialisation unchanged.
  const read = async (file: string) =>
    (await readFile(join(process.cwd(), "src/assets/og", file))).toString("base64");
  return Promise.all([
    read("fraunces-latin-400-normal.woff"),
    read("fraunces-latin-400-italic.woff"),
    read("jetbrains-mono-latin-400-normal.woff"),
  ]);
}

/** The shared card: charcoal, an italic accent, a mono eyebrow and footer. */
export async function renderOg({
  eyebrow,
  title,
  lead,
  accent,
  footer,
}: {
  eyebrow: string;
  title: string;
  /** An optional second line: plain lead-in, then the italic lime accent. */
  lead?: string;
  accent?: string;
  footer: string;
}) {
  const [serif, serifItalic, mono] = (await loadFonts()).map((b64) => {
    const bytes = Buffer.from(b64, "base64");
    return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
  });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0d0e10",
          backgroundImage:
            "radial-gradient(circle at 88% 12%, rgba(200,242,90,0.10), transparent 42%)",
          color: "#ece7dd",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 999,
              border: "1.5px solid rgba(236,231,221,0.28)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "Fraunces",
              fontStyle: "italic",
              fontSize: 26,
            }}
          >
            b
          </div>
          <div style={{ fontFamily: "Mono", fontSize: 20, letterSpacing: 3, color: "#8f8b83", textTransform: "uppercase" }}>
            {eyebrow}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontFamily: "Fraunces", fontSize: title.length > 26 ? 84 : 104, lineHeight: 1.04, letterSpacing: -2 }}>
          <span>{title}</span>
          {accent ? (
            <div style={{ display: "flex", gap: 26 }}>
              {lead ? <span>{lead}</span> : null}
              <span style={{ fontStyle: "italic", color: "#c8f25a" }}>{accent}</span>
            </div>
          ) : null}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(236,231,221,0.14)",
            paddingTop: 28,
            fontFamily: "Mono",
            fontSize: 20,
            color: "#8f8b83",
          }}
        >
          <span>{footer}</span>
          <span style={{ color: "#ece7dd" }}>Ben Okwulu</span>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Fraunces", data: serif, style: "normal", weight: 400 },
        { name: "Fraunces", data: serifItalic, style: "italic", weight: 400 },
        { name: "Mono", data: mono, style: "normal", weight: 400 },
      ],
    },
  );
}
