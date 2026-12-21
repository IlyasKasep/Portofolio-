import type { Metadata } from "next";
import { redirect } from "next/navigation";
import DigitalGiftSection from "@/sections/digital-gift-section";

export const metadata: Metadata = {
  title: "Katalog Kado & Undangan Digital | Muhammad Ilyas Satria Fauzan",
  description:
    "Katalog website kado & undangan pernikahan digital interaktif: Retro 8-Bit, Aesthetic Minimalis, Cyberpunk Y2K, Blox 3D Couple Mabar, dan Undangan Pernikahan Quiet-Luxury.",
  alternates: { canonical: "/katalog" },
  openGraph: {
    title: "Katalog Kado & Undangan Digital | Muhammad Ilyas Satria Fauzan",
    description:
      "Koleksi website kado & undangan pernikahan digital interaktif: Retro 8-Bit, Aesthetic Minimalis, Cyberpunk Y2K, Blox 3D Game Edition, dan Undangan Pernikahan.",
    url: "/katalog",
  },
};

export const revalidate = 3600;

export default function KatalogPage() {
  const externalCatalogUrl = process.env.NEXT_PUBLIC_KATALOG_URL?.trim();
  if (externalCatalogUrl && /^https?:\/\//i.test(externalCatalogUrl)) {
    redirect(externalCatalogUrl);
  }

  return (
    <main className="min-h-dvh bg-background text-foreground pt-14 sm:pt-20">
      <DigitalGiftSection />
    </main>
  );
}
