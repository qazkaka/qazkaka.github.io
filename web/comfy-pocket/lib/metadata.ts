import type { Metadata, Viewport } from "next";
import {
  appStoreId,
  asset,
  copy,
  sitePath,
  type HelpFile,
  type Locale,
} from "./content";

export function metadataFor(locale: Locale, file?: HelpFile): Metadata {
  const t = copy[locale];
  const title = file
    ? `Comfy Pocket — ${file === "support.html" ? t.support : t.privacy}`
    : t.title;
  const description =
    file === "support.html"
      ? locale === "ja"
        ? "Comfy Pocketの接続方法、よくある質問、拡張ノードの導入手順、お問い合わせ先。"
        : "Connection help, common questions, extension setup and contact information for Comfy Pocket."
      : file === "PrivacyPolicy.html"
        ? locale === "ja"
          ? "Comfy Pocketのデータの取り扱いと端末内の保存について。"
          : "How Comfy Pocket handles your data and stores it on your device."
        : t.description;
  const path = (language: Locale) => `${sitePath(language)}${file ?? ""}`;
  return {
    metadataBase: new URL("https://qazkaka.github.io"),
    title,
    description,
    alternates: {
      canonical: path(locale),
      languages: {
        en: path("en"),
        ja: path("ja"),
        "x-default": path("en"),
      },
    },
    itunes: file ? null : { appId: appStoreId },
    icons: { icon: asset("favicon.png"), apple: asset("apple-touch-icon.png") },
    openGraph: {
      type: "website",
      siteName: "Comfy Pocket",
      title,
      description,
      url: path(locale),
      locale: locale === "ja" ? "ja_JP" : "en_US",
      alternateLocale: locale === "ja" ? "en_US" : "ja_JP",
      images: [{ url: asset("icon-512.png"), width: 512, height: 512 }],
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: [asset("icon-512.png")],
    },
  };
}
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f7fc" },
    { media: "(prefers-color-scheme: dark)", color: "#15131d" },
  ],
  colorScheme: "light dark",
};
