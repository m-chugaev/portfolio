import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { PROJECTS_INDEX_PATH } from "@/data/projects";
import { SERVICES_INDEX_PATH } from "@/data/services";

export const metadata: Metadata = {
  title: `Страница не найдена — ${profile.name}`,
  description:
    "Такого адреса на сайте нет. Откройте услуги, проекты или напишите в Telegram.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div>
      <Header />
      <main className="mx-auto flex min-h-[70vh] w-full max-w-6xl flex-col justify-center gap-5 px-4 pt-24 pb-16">
        <h1 className="max-w-xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          Страница не найдена
        </h1>
        <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
          Этого адреса нет. Загляните в услуги и проекты или напишите в
          Telegram — разберём задачу.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button asChild>
            <Link href="/" prefetch={false}>
              На главную
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href={SERVICES_INDEX_PATH} prefetch={false}>
              Услуги
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href={PROJECTS_INDEX_PATH} prefetch={false}>
              Проекты
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <a href={profile.contacts.telegram.href}>Написать в Telegram</a>
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
