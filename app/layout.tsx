import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const metadataBase = new URL(`${protocol}://${host}`);
  const title = "FamStay Tanah Adlena | Family Stay, Penginapan & Resto";
  const description =
    "FamStay Tanah Adlena menghadirkan penginapan ramah keluarga dan resto dalam suasana yang hangat, nyaman, dan mudah direservasi.";

  return {
    metadataBase,
    title,
    description,
    icons: { icon: "/og.png", shortcut: "/og.png" },
    openGraph: {
      title,
      description,
      type: "website",
      locale: "id_ID",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "FamStay Tanah Adlena" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og.png"],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
