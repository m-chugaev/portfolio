export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://web-dev.su",
  name: "Михаил Чугаев",
  businessName: "Михаил Чугаев — разработка",
  locale: "ru_RU",
  updated: "2026-11-30",
  og: {
    path: "/og.jpg",
    width: 1200,
    height: 629,
    type: "image/jpeg",
  },
  logo: {
    path: "/android-chrome-512x512.png",
    width: 512,
    height: 512,
    type: "image/png",
  },
} as const;

export const yandexMetrika = {
  id: 114130745,
  src: "https://mc.yandex.ru/metrika/tag.js?id=114130745",
  watch: "https://mc.yandex.ru/watch/114130745",
} as const;

export function siteOrigin(): string {
  return site.url.replace(/\/$/, "");
}
