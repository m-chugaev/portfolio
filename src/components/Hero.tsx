import { Clock3Icon, MessagesSquareIcon } from "lucide-react";
import Link from "next/link";
import { profile } from "@/data/profile";
import { servicePath, services, type Service } from "@/data/services";
import { Button } from "@/components/ui/button";
import { Advantages } from "./Advantages";
import { TechStack } from "./TechStack";

const homeOfferIds = [
  "telegram-bots",
  "booking-sites",
  "web-apps",
  "integrations",
] as const;

function offerDetail(service: Service): string {
  switch (service.id) {
    case "telegram-bots":
      return `${service.terms.price}, 3–5 дней`;
    case "booking-sites":
      return `${service.priceLabel}, от 2 дней`;
    case "web-apps":
      return service.priceLabel;
    case "integrations":
      return "цена после разбора задачи";
    default:
      return service.priceLabel;
  }
}

export function Hero() {
  const offers = homeOfferIds.flatMap((id) => {
    const service = services.find((item) => item.id === id);
    return service ? [service] : [];
  });

  return (
    <section
      className="relative flex flex-col overflow-hidden lg:min-h-svh"
      aria-labelledby="hero-title"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <picture className="hero-photo-mask absolute inset-0">
          <source
            media="(max-width: 767px)"
            srcSet="/hero-bg-sm.webp"
            type="image/webp"
          />
          <source srcSet="/hero-bg.webp" type="image/webp" />
          <img
            src="/hero-bg.jpg"
            alt=""
            width={1400}
            height={788}
            decoding="async"
            fetchPriority="low"
            className="size-full object-cover object-[70%_calc(18%-50px)] sm:object-[74%_14%] md:object-[78%_10%] lg:object-[82%_8%] xl:object-[84%_6%]"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-b from-background/55 via-background/30 to-background/90 md:bg-gradient-to-r md:from-background/75 md:via-background/20 md:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/15" />
        <div className="absolute inset-y-0 left-0 hidden w-1/4 bg-gradient-to-r from-background/35 to-transparent md:block" />
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pt-20 pb-8 sm:pt-24 sm:pb-10 lg:justify-center lg:py-28">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,38rem)_minmax(18rem,24rem)] lg:items-end lg:gap-12">
          <div className="flex max-w-xl flex-col gap-5 sm:gap-6">
            <h1
              id="hero-title"
              className="text-[clamp(2.15rem,8vw,3.5rem)] font-semibold leading-[1.12] tracking-tight text-balance sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]"
            >
              {profile.headline}{" "}
              <span className="text-gradient">{profile.headlineAccent}</span>
            </h1>
            <p className="max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground sm:text-base md:text-lg">
              {profile.slogan} Фрилансер-разработчик: разработка сайтов на
              заказ, чат-боты и связка с CRM. Беру бота, оплату или небольшой
              сайт как одну задачу.
            </p>
            <ul className="flex max-w-xl flex-col gap-2 text-sm sm:text-[0.95rem]">
              {offers.map((service) => (
                <li
                  key={service.id}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 border-b border-white/10 pb-2"
                >
                  <Link
                    href={servicePath(service.id)}
                    prefetch={false}
                    className="font-medium underline-offset-4 hover:underline"
                  >
                    {service.navLabel}
                  </Link>
                  <span className="text-muted-foreground">
                    {offerDetail(service)}
                  </span>
                </li>
              ))}
            </ul>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              «От» — нижняя граница базового состава, не цена любой задачи.
              Срок считается после согласования и материалов.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Button size="lg" className="w-full sm:w-auto" asChild>
                <a href={profile.contacts.telegram.href}>
                  <MessagesSquareIcon data-icon="inline-start" />
                  Обсудить проект
                </a>
              </Button>
              <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                <Clock3Icon className="size-4 shrink-0" aria-hidden="true" />
                {profile.responseNote}
              </p>
            </div>
          </div>
          <TechStack />
        </div>
      </div>

      <Advantages />
    </section>
  );
}
