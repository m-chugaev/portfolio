import type { Metadata } from "next";
import { profile } from "@/data/profile";
import {
  PROJECTS_INDEX_PATH,
  projectPath,
  type Project,
  projects,
} from "@/data/projects";
import {
  SERVICES_INDEX_PATH,
  servicePath,
  services,
  servicesIndex,
  type Service,
} from "@/data/services";
import { site, siteOrigin } from "@/data/site";

export const seo = {
  title: "Разработка чат-ботов, интеграций и сайтов на заказ — Михаил Чугаев",
  description:
    "Фрилансер-разработчик: разработка сайтов на заказ, чат-бот от 10 000 ₽ за 3–5 дней, кабинет от 10 000 ₽ за экран. Интеграции — после разбора.",
  keywords: [
    "разработка чат-ботов",
    "разработка сайтов на заказ",
    "фрилансер-разработчик",
    "разработка telegram бота",
    "интеграция Битрикс24",
    "интеграция amoCRM",
    "разработка веб-приложения",
    "Михаил Чугаев",
  ],
  ogAlt: `${profile.name} — разработка чат-ботов, интеграций и сайтов на заказ`,
  projectsIndexTitle: `Проекты — кейсы и опыт · ${profile.name}`,
  projectsIndexDescription:
    "Кейсы Михаила Чугаева: HRM SaaS, работа в команде Studyworld над Studybay, сайт МГУ им. Петра Великого и iOS-приложение Life Tracker — роли, стек и ссылки.",
} as const;

export function personId(): string {
  return `${absoluteUrl("/")}#person`;
}

export function websiteId(): string {
  return `${absoluteUrl("/")}#website`;
}

export function businessId(): string {
  return `${absoluteUrl("/")}#business`;
}

export function serviceEntityId(id: string): string {
  return `${absoluteUrl(servicePath(id))}#service`;
}

const filePathPattern = /\/[^/]+\.[A-Za-z0-9]+$/;

export function canonicalPath(path = "/"): string {
  if (path === "/" || path === "") {
    return "/";
  }

  const withLeadingSlash = path.startsWith("/") ? path : `/${path}`;
  const stripped =
    withLeadingSlash.length > 1
      ? withLeadingSlash.replace(/\/+$/, "")
      : withLeadingSlash;

  if (filePathPattern.test(stripped)) {
    return stripped;
  }

  return `${stripped}/`;
}

export function absoluteUrl(path = "/"): string {
  return `${siteOrigin()}${canonicalPath(path)}`;
}

const ogImage = {
  url: absoluteUrl(site.og.path),
  width: site.og.width,
  height: site.og.height,
  alt: seo.ogAlt,
  type: site.og.type,
};

function logoNode() {
  const url = absoluteUrl(site.logo.path);

  return {
    "@type": "ImageObject",
    "@id": `${absoluteUrl("/")}#logo`,
    url,
    contentUrl: url,
    width: site.logo.width,
    height: site.logo.height,
    encodingFormat: site.logo.type,
    caption: site.businessName,
  };
}

function offerFor(service: Service) {
  return {
    "@type": "Offer",
    url: absoluteUrl(servicePath(service.id)),
    itemOffered: { "@id": serviceEntityId(service.id) },
  };
}

function faqPageNode(
  id: string,
  items: readonly { question: string; answer: string }[],
) {
  return {
    "@type": "FAQPage",
    "@id": id,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  ogType = "website",
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogType?: "website" | "article";
}): Metadata {
  const pathWithSlash = canonicalPath(path);

  return {
    title,
    description,
    keywords: keywords ?? [...seo.keywords],
    alternates: {
      canonical: pathWithSlash,
      languages: {
        ru: pathWithSlash,
      },
    },
    openGraph: {
      type: ogType,
      locale: site.locale,
      url: pathWithSlash,
      siteName: profile.name,
      title,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl(site.og.path)],
    },
  };
}

function personNode() {
  const pageUrl = absoluteUrl("/");
  const knowsAbout = [
    ...profile.skills.map((item) => item.name),
    ...profile.skillRequests.map((item) => item.name),
  ];

  return {
    "@type": "Person",
    "@id": personId(),
    name: profile.name,
    url: pageUrl,
    jobTitle: profile.roles,
    description: seo.description,
    email: profile.contacts.email.label,
    image: absoluteUrl(site.og.path),
    sameAs: [profile.contacts.telegram.href, profile.contacts.habr.href],
    knowsAbout,
    makesOffer: services.map((service) => offerFor(service)),
    workExample: projects.map((project) => ({
      "@type":
        project.jsonLdType === "SoftwareApplication"
          ? "SoftwareApplication"
          : "CreativeWork",
      name: project.title,
      description: project.description,
      url: absoluteUrl(projectPath(project.id)),
      ...(project.href ? { sameAs: project.href } : {}),
    })),
  };
}

function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": websiteId(),
    url: absoluteUrl("/"),
    name: profile.name,
    inLanguage: "ru",
    description: seo.description,
    publisher: { "@id": personId() },
  };
}

export function getSiteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [personNode(), websiteNode()],
  };
}

function serviceOffer(service: Service) {
  const offer: Record<string, unknown> = {
    "@type": "Offer",
    url: absoluteUrl(servicePath(service.id)),
    itemOffered: { "@id": serviceEntityId(service.id) },
  };

  if (service.offerMinPrice && service.offerDescription) {
    offer.priceCurrency = "RUB";
    offer.description = service.offerDescription;
    offer.priceSpecification = {
      "@type": "PriceSpecification",
      priceCurrency: "RUB",
      minPrice: service.offerMinPrice,
    };
    return offer;
  }

  offer.description = service.terms.price;
  return offer;
}

export function getHomePageGraph() {
  const pageUrl = absoluteUrl("/");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: seo.title,
        description: seo.description,
        inLanguage: "ru",
        isPartOf: { "@id": websiteId() },
        about: { "@id": businessId() },
        mainEntity: { "@id": businessId() },
      },
      {
        "@type": "ProfessionalService",
        "@id": businessId(),
        name: site.businessName,
        alternateName: "web-dev.su",
        url: pageUrl,
        image: absoluteUrl(site.og.path),
        logo: logoNode(),
        description: seo.description,
        email: profile.contacts.email.label,
        inLanguage: "ru",
        areaServed: {
          "@type": "Country",
          name: "Россия",
        },
        founder: { "@id": personId() },
        sameAs: [profile.contacts.telegram.href, profile.contacts.habr.href],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Услуги",
          itemListElement: services.map(serviceOffer),
        },
      },
      {
        "@type": "ItemList",
        name: "Над чем я работал",
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.title,
          description: project.product,
          url: absoluteUrl(projectPath(project.id)),
        })),
      },
      {
        "@type": "ItemList",
        name: "Популярные запросы бизнеса сейчас",
        itemListElement: profile.skillRequests.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
        })),
      },
      {
        "@type": "ItemList",
        name: "Услуги",
        itemListElement: services.map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: service.h1,
          description: service.cardPitch,
          url: absoluteUrl(servicePath(service.id)),
        })),
      },
    ],
  };
}

export function getProjectsIndexGraph() {
  const pageUrl = absoluteUrl(PROJECTS_INDEX_PATH);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: seo.projectsIndexTitle,
        description: seo.projectsIndexDescription,
        inLanguage: "ru",
        isPartOf: { "@id": websiteId() },
        about: { "@id": personId() },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#list`,
        name: "Кейсы",
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.title,
          description: project.product,
          url: absoluteUrl(projectPath(project.id)),
        })),
      },
      breadcrumbNode(pageUrl, [
        { name: "Главная", path: "/" },
        { name: "Проекты", path: PROJECTS_INDEX_PATH },
      ]),
    ],
  };
}

export function getServicesIndexGraph() {
  const pageUrl = absoluteUrl(SERVICES_INDEX_PATH);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: servicesIndex.seoTitle,
        description: servicesIndex.seoDescription,
        inLanguage: "ru",
        isPartOf: { "@id": websiteId() },
        about: { "@id": personId() },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#list`,
        name: "Услуги",
        itemListElement: services.map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: service.h1,
          description: service.cardPitch,
          url: absoluteUrl(servicePath(service.id)),
        })),
      },
      faqPageNode(`${pageUrl}#faq`, servicesIndex.faq),
      breadcrumbNode(pageUrl, [
        { name: "Главная", path: "/" },
        { name: "Услуги", path: SERVICES_INDEX_PATH },
      ]),
    ],
  };
}

export function getServicePageGraph(service: Service) {
  const path = servicePath(service.id);
  const pageUrl = absoluteUrl(path);
  const serviceId = serviceEntityId(service.id);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: service.seoTitle,
        description: service.seoDescription,
        inLanguage: "ru",
        isPartOf: { "@id": websiteId() },
        about: { "@id": serviceId },
        mainEntity: { "@id": serviceId },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "Service",
        "@id": serviceId,
        name: service.h1,
        description: service.seoDescription,
        url: pageUrl,
        serviceType: service.serviceType,
        provider: [{ "@id": businessId() }, { "@id": personId() }],
        areaServed: {
          "@type": "Country",
          name: "Россия",
        },
        availableLanguage: "ru",
        ...(service.offerMinPrice && service.offerDescription
          ? {
              offers: {
                "@type": "Offer",
                priceCurrency: "RUB",
                description: service.offerDescription,
                priceSpecification: {
                  "@type": "PriceSpecification",
                  priceCurrency: "RUB",
                  minPrice: service.offerMinPrice,
                },
              },
            }
          : {}),
      },
      faqPageNode(`${pageUrl}#faq`, service.faq),
      breadcrumbNode(pageUrl, [
        { name: "Главная", path: "/" },
        { name: "Услуги", path: SERVICES_INDEX_PATH },
        { name: service.navLabel, path },
      ]),
    ],
  };
}

export function getProjectPageGraph(project: Project) {
  const path = projectPath(project.id);
  const pageUrl = absoluteUrl(path);
  const workId = `${pageUrl}#work`;
  const workType =
    project.jsonLdType === "SoftwareApplication"
      ? "SoftwareApplication"
      : "CreativeWork";

  const work: Record<string, unknown> = {
    "@type": workType,
    "@id": workId,
    name: project.title,
    description: project.description,
    url: pageUrl,
    inLanguage: "ru",
    creator: { "@id": personId() },
    author: { "@id": personId() },
    keywords: project.stack.join(", "),
    ...(project.href ? { sameAs: project.href } : {}),
  };

  if (project.jsonLdType === "SoftwareApplication") {
    work.applicationCategory = project.applicationCategory;
    work.operatingSystem = project.operatingSystem;
    work.offers = {
      "@type": "Offer",
      price: "0",
      priceCurrency: "RUB",
    };
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: project.seoTitle,
        description: project.seoDescription,
        inLanguage: "ru",
        isPartOf: { "@id": websiteId() },
        about: { "@id": workId },
        mainEntity: { "@id": workId },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      work,
      breadcrumbNode(pageUrl, [
        { name: "Главная", path: "/" },
        { name: "Проекты", path: PROJECTS_INDEX_PATH },
        { name: project.title, path },
      ]),
    ],
  };
}

function breadcrumbNode(
  pageUrl: string,
  items: { name: string; path: string }[],
) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: items.map((item, index) => {
      const href = absoluteUrl(item.path);

      return {
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: href,
        url: href,
      };
    }),
  };
}
