# Редизайн Syntecho: что сделано и план на весь сайт

Ветка `redesign`, репозиторий DmitrySyntecho/syntecho. Локально: `pnpm dev -p 3211`.

## 1. Что уже сделано (главная + общие части)

### Система дизайна («rd-», `app/globals.css`)
- Цвета только из стайлгайда: ink `#0D0B1A`, один акцент `#7C3AED` (+ светлый `#A78BFA` на тёмном), бирюзовый `#0CD8D8` только в графике и галочках. Нейтральные — тонированные (`--rd-paper`, `--rd-line`, `--rd-text-2/3`).
- Шрифт Geist, заголовки вес 500, обычный регистр; подписи секций — Geist Mono с «осколком» из логотипа (`.rd-kicker` + `.rd-shard`), без КАПСА.
- Заголовки максимум 3 строки на любом экране (320–1920). Проверка: `node scripts/shoot.mjs <url> <dir> --scrolls=0 --width=W` печатает каждый заголовок длиннее 3 строк.
- Сетка 4px, контейнер `.rd-container` 1240px.
- Ритм секций: тёмная (`.rd-dark`) ↔ светлые (`.rd-white`, `.rd-paper`), светлых больше.
- Одна кривая анимации `--rd-ease`; без бесконечных пульсаций.

### Компоненты
| Что | Где |
|---|---|
| Кнопки со светом за курсором (`rd-btn-primary / ghost / outline / ink`) | globals.css + `PointerLight` |
| Карточки с подсветкой за курсором (`rd-card-light / dark`) | globals.css |
| Появление блоков при скролле с разных сторон (GSAP) | `components/redesign/motion.tsx` → `Reveal`, `DrawLine` |
| Шапка: светлая плавающая плашка, мегаменю с иконкой и картинкой на каждый пункт | `components/site-header.tsx`, `components/redesign/mega-menu.tsx` |
| Нижнее меню на телефоне (прячется при скролле вниз) | `components/redesign/mobile-dock.tsx` |
| Видео: превью само играет, по клику полноэкранная панель выезжает снизу | `components/redesign/home/video.tsx` |
| Карусели логотипов: в центре цвет бренда, к краям серые | `components/redesign/home/integrations.tsx` |
| Футер: логотип, светлый | `components/site-footer.tsx` |

### Графика (Higgsfield)
- 50 плоских векторных иконок (Recraft, не 3D) — `public/icons/home/*.svg`
- 39 картинок мегаменю — `public/images/menu/*.webp`
- Сцены главной (hero с птицей, стол с архитектурой) — `public/images/home-redesign/`

### Главная (`app/(site)/page.tsx`)
Hero с видео справа → интеграции → проблема → решение → услуги → отрасли → процесс → FAQ → CTA. Всё через `components/redesign/home/*`.

## 2. Что на сайте ещё в старом дизайне

608 страниц `page.tsx`:
- **204 городские страницы** в группах `(chicago) (cleveland) (dallas) (houston) (new-york)` + городские варианты в `(site)` (nashville, orlando, raleigh, tampa, west-palm-beach). Почти все собраны из ~45 шаблонов `components/<услуга>/<услуга>-page.tsx`.
- **Шаблоны-лидеры**: `odoo-integration-page` (71 стр.), `city-service-hero` (50), `hero-with-animation` (39), `areas-we-serve` (37), `data-analytics-page` (29), `related-services` (28), `erp-software-development-page` (17) и др.
- **Самостоятельные страницы** (~90): about, team, careers, contact, services, solutions, industries, integrations, platforms, resources (блог), tools, comparisons, work (кейсы), how-we-work, locations, security, privacy-policy, terms-of-service, sitemap-page, qualify, assessment, 404.
- **Формы**: `QuoteFormModal`, `ContactForm`, `FormModal` (qualify), оценщик проекта (estimator), assessment.

Старые приёмы, которые надо убрать везде: жирные заголовки (282 файла), градиенты (234), КАПС с разрядкой (103), разноцветные иконки lucide в цветных плашках, градиентный текст, «свечения» карточек, сетка-фон, `animate-pulse`.

## Статус (18.12.2026)

- [x] Этап A — набор компонентов, сцены (71), охрана заголовков, страховочный слой, формы, футер, 404
- [x] Этап B — общие секции всех шаблонов услуг и городов (~250 страниц)
- [x] Этап C — оставшиеся 214 файлов (6 пакетов): хабы, отрасли, решения, блог, кейсы, контакты, о нас, команда, вакансии, инструменты и калькуляторы, оценщик, qualify, сравнения, платформы, локации, how-we-work, карта сайта, privacy, terms, все городские страницы
- [x] Этап D — полный обход 496 адресов × 2 ширины: 0 горизонтальных прокруток, 0 старых стилей; исправлены длинные заголовки и 10 битых адресов в sitemap
- [ ] Выкладка: ветка `redesign` в Syntecho-LLC/Syntecho-web готова, ждёт переключения Production branch в Netlify (откат — вернуть `main`)

## 3. План раскатки

### Этап A — общий фундамент (сначала, один раз)
1. **Набор для внутренних страниц** `components/redesign/kit/`: `PageHero` (тёмный или светлый, картинка Higgsfield справа, хлебные крошки, ≤3 строки), `Section` + `SectionHead`, `FeatureGrid` (наши иконки), `Split` (текст + картинка), `Steps`, `Stats`, `CtaBand`, `Faq`, `RelatedLinks`, `Prose` (для terms/privacy/блога), `FormShell`.
2. **Перешить общие компоненты, не меняя их пропсов** — так сразу обновятся сотни страниц: `HeroWithAnimation`, `CityServiceHero`, `AreasWeServe`, `RelatedServices`, `ServiceFaq`, `FadeIn` (→ мягкий выезд по кривой сайта), `Breadcrumbs`, `QuoteFormModal`, `ContactForm`.
3. **Страховочный слой стилей** для ещё не переделанных мест: заголовки 500, КАПС-подписи → моно-подписи, градиентный текст → сплошной, градиентные кнопки → акцентные. Чтобы ни одна страница не выглядела «из 2000-х» даже до своей очереди.
4. **Карта иконок**: lucide-иконка → наша иконка (по смыслу), недостающие догенерировать в Higgsfield тем же стилем.

### Этап B — шаблоны услуг и городов
Перевести все ~45 шаблонов `*-page.tsx` на набор из этапа A, по группам:
- Odoo / ERP / NetSuite / интеграции
- AI (software, automation, agents, integration, consulting)
- Отраслевые (healthcare, fintech, logistics, real estate, insurance, education, energy, travel, automotive, telemedicine, ecommerce, accounting, embedded…)
- IT-услуги (consulting, outsourcing, support, security, company, offshore, dedicated team, staff augmentation)
- Data / cloud / web / mobile / SaaS / custom
Для каждой группы — сцена для hero в Higgsfield (одна на услугу, ~35 шт.) в стиле главной.

### Этап C — самостоятельные страницы и формы
about, team, careers, contact, services/solutions/industries-хабы, integrations, platforms, resources + статьи, tools + калькуляторы, comparisons, work (кейсы), how-we-work, locations + городские хабы, security, **privacy-policy, terms-of-service** (читаемая типографика, оглавление), sitemap-page, qualify, assessment, 404. Все формы — единый стиль полей, состояния ошибок и успеха.

### Этап D — проверка всего сайта
- Скрипт обходит **все 608 адресов** на 390 и 1440: горизонтальный скролл, ошибки консоли, заголовки длиннее 3 строк.
- Скриншоты по одному представителю каждого шаблона, ручной разбор.
- `pnpm build` без ошибок, коммит и пуш после каждого этапа.

## 4. Правила (не нарушать)
- Ничего не пушить в Syntecho-LLC/Syntecho-web; только `origin` = DmitrySyntecho/syntecho, ветка `redesign`.
- Тексты и SEO-метаданные страниц не менять (кроме случаев, когда заголовок не влезает в 3 строки — тогда сократить и сказать).
- Иконки только плоские 2D, генерация через Higgsfield.
- Тёмная тема отключена (`forcedTheme="light"`).
