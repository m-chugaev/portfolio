# Портфолио — Михаил Чугаев

Личный сайт-портфолио fullstack-разработчика и тимлида. Тёмный hero с фото, блок технологий (с переключением на бизнес-запросы), услуги, избранные кейсы и контакты.

## Стек

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** + компоненты в стиле shadcn/ui
- Сборка в **статику** (`output: "export"`) — результат в папке `out/`

## Возможности

- Hero: фото, заголовок про ботов, интеграции и сайты, цены «от», CTA в Telegram, стек технологий
- Переключение «… и другие…» → популярные бизнес-запросы
- Карточки проектов со слайдшоу превью и годами, ссылка на страницу кейса
- SEO-страницы услуг (`/services`, `/services/<slug>`) и кейсов (`/projects/<slug>`), включая концепт с визуальным до/после
- Отдельные лендинги конверсии: «Повышение конверсии сайта и лендинга» (`/services/povyshenie-konversii/`), «Анализ и аудит конверсии сайта» (`/services/audit-konversii/`) и «Квиз для сайта» (`/services/kviz-dlya-sajta/`). Демо-цифры подписаны как демо, пример или имитация. Остальные страницы не меняют оформление
- Блок «Это не все проекты» с дополнительными направлениями
- Адаптив под мобильные и десктоп
- SEO/OG, robots, sitemap, JSON-LD и Яндекс Метрика

## Структура

```
src/
  app/           # layout, главная, /services, /projects, robots.ts, sitemap.ts, стили
  components/    # Hero, TechStack, услуги, проекты, кейсы, контакты, UI, JSON-LD, Метрика
  data/          # site.ts, profile.ts, services.ts, projects.ts, experience.ts
  lib/           # утилиты и SEO/JSON-LD
public/
  promo/         # скриншоты проектов
  icons/         # иконки технологий и преимуществ
  hero-bg.jpg    # фон hero, запасной JPEG
  hero-bg.webp   # фон hero
  hero-bg-sm.webp # фон hero на узком экране
  og.jpg         # превью ссылки 1200×629
  llms.txt       # краткое описание сайта для языковых моделей
out/             # статическая сборка (после npm run build)
```

## Требования

- Node.js 20+ (рекомендуется LTS)
- npm

## Установка и запуск

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

### Production (статика)

```bash
npm run build
```

Готовые файлы появятся в `out/`. Эту папку можно отдавать любым статическим хостингом (nginx, Cloudflare Pages, Timeweb и т.п.).

### Другие команды

| Команда         | Описание               |
| --------------- | ---------------------- |
| `npm run dev`   | Разработка (Turbopack) |
| `npm run build` | Сборка статики в `out/`|
| `npm run lint`  | ESLint                 |

## Контент

Основные тексты и данные правятся в:

- `src/data/profile.ts` — имя, слоган, навыки, преимущества, контакты
- `src/data/services.ts` — тексты лендингов услуг, FAQ, связанность с кейсами
- `src/data/projects.ts` — проекты, годы, теги, ссылки, тексты страниц кейсов
- `src/data/experience.ts` — дополнительный опыт без отдельных страниц кейсов
- `src/data/site.ts` — прод-URL, Open Graph, счётчик Яндекс Метрики
- `src/lib/seo.ts` — title, description, keywords, JSON-LD

Превью проектов кладите в `public/promo/`, иконки — в `public/icons/`.
Картинка для превью ссылки: `public/og.jpg` (фактически 1200×629; размеры в meta совпадают с файлом).

## SEO и превью ссылок

Canonical, Open Graph и Twitter Card собираются из `site.url`. На продакшене это `https://web-dev.su` (без www: такой хост сейчас не резолвится). У каждой страницы свой title, description и canonical. После `npm run build` в `out/` также появляются:

- `robots.txt` и `sitemap.xml` (главная со слэшем, `/services/`, лендинги услуг, `/projects/` и страницы кейсов, у каждого URL есть `lastmod`)
- В `next.config.ts` включён `trailingSlash`, чтобы статический хост отдавал `/projects/` как папку с `index.html`. Канонические URL и JSON-LD используют тот же завершающий слэш, включая `https://web-dev.su/`
- У страниц один язык, поэтому в `hreflang` только `ru` на тот же канонический URL
- Шрифт IBM Plex Sans подключается через `next/font` с подмножествами `cyrillic` и `latin`. `font-display: optional` и без preload, чтобы первая отрисовка не ждала файл шрифта
- JSON-LD: на всех страницах `Person` и `WebSite`; на главной — `WebPage` и `ProfessionalService` («Михаил Чугаев — разработка», `logo` — `android-chrome-512x512.png`) и списки; на услугах — `Service` (`provider` на `#business` и `#person`), `FAQPage` и `BreadcrumbList` (у пункта есть и `item`, и `url`); на кейсах — `CreativeWork` / `SoftwareApplication` и `BreadcrumbList`. У файлов (`og.jpg`, логотип) в абсолютном URL нет завершающего слэша, у страниц есть. Текст FAQ в разметке совпадает с видимым.
- `out/404.html` — страница «не найдено» с `noindex`. Код ответа 404 задаёт веб-сервер, не сборка Next.js
- `llms.txt` — фактическое описание сайта, URL услуг и кейсов для AI-поиска, не сигнал ранжирования

Для корректного превью в Telegram задайте домен **до** сборки:

```bash
# .env.local или переменная на хостинге
NEXT_PUBLIC_SITE_URL=https://web-dev.su
```

По умолчанию в `site.ts` указан `https://web-dev.su`. После смены картинки или meta сбросьте кэш мессенджеров (WebpageBot и аналоги).

На сайте подключена Яндекс Метрика, счётчик `114130745` (`ssr`, webvisor, clickmap, ecommerce/`dataLayer`, accurateTrackBounce, trackLinks). Тяжёлый `tag.js` не блокирует первую отрисовку: он стартует по первому нажатию клавиши или указателя, либо через 4,5 секунды после загрузки. Noscript-пиксель есть в HTML. Первый просмотр считает `init`; при клиентской навигации Next.js уходит отдельный `hit` без повторной инициализации. Хостинг сейчас без CSP; если появится — нужны `mc.yandex.ru` / `mc.yandex.com`.

## Деплой (статический хостинг)

Пример настроек:

| Поле                 | Значение        |
| -------------------- | --------------- |
| Команда сборки       | `npm run build` |
| Директория сборки    | `out`           |
| Путь до проекта      | корень репо     |

Node.js-сервер (`npm start`) не нужен.

Сайт отдаёт Caddy. Готовый фрагмент конфига — [`deploy/Caddyfile`](deploy/Caddyfile). В `root` нужно подставить каталог, куда выкладывается содержимое `out/` (в примере это `/var/www/web-dev.su`).

Конфиг не подменяет отсутствующие адреса файлом `index.html`: для них остаётся 404, а телом ответа становится `404.html`. `robots.txt`, `sitemap.xml` и `llms.txt` отдаются как файлы со своими типами `text/plain` и `application/xml`. Каталог со слэшем на конце ищется как `index.html`, адрес без слэша перенаправляется на вариант со слэшем. Файл проверки Яндекса `public/yandex_986b9f3382a26cf6.html` нужно оставить на месте.

`www.web-dev.su` сейчас не резолвится, канонический хост — `https://web-dev.su`. Отдельный редирект с www имеет смысл только после DNS-записи.
