import type { ProjectVisualType } from "./project-visuals";

export type ProjectType = "commercial" | "volunteer";

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  url?: string;
  stagingUrl?: string;
  type: ProjectType;
  visual: ProjectVisualType;
  nda?: boolean;
  stack: string[];
  summary: string;
  technical: string;
  features: string[];
  accent: string;
};

export const projects: Project[] = [
  {
    id: "kau",
    title: "Карпатський університет ім. Августина Волошина",
    subtitle: "Офіційний сайт + LMS",
    url: "https://kau.com.ua",
    type: "commercial",
    visual: "education",
    stack: [
      "WordPress",
      "Custom Theme",
      "Slider Revolution",
      "LMS",
      "PHP",
      "MySQL",
    ],
    accent: "#1e3a5f",
    summary:
      "Enterprise-рішення для ЗВО: спроєктував і реалізував повний цифровий контур — публічний портал, документообіг і LMS з role-based доступом для студентів і викладачів.",
    technical:
      "WordPress з кастомною темою та власною версткою. Slider Revolution для hero-слайдера. Деревоподібне мегаменю (факультети, кафедри, підрозділи). Архів PDF-документів у медіатеці. LMS з окремою автентифікацією, role-based доступом і особистими кабінетами.",
    features: [
      "Мегаменю з ієрархією факультетів і кафедр",
      "LMS: матеріали, завдання, розклад, ролі доступу",
      "Архів офіційних PDF (накази, звіти, навчальні плани)",
      "Адаптивна верстка під фірмовий стиль університету",
    ],
  },
  {
    id: "keuapc",
    title: "Мукачівсько-Карпатська єпархія ПЦУ",
    subtitle: "Офіційний сайт релігійної установи",
    url: "https://keuapc.org",
    type: "commercial",
    visual: "corporate",
    stack: ["WordPress", "Custom Theme", "PHP", "Custom Layout"],
    accent: "#4a3728",
    summary:
      "Корпоративний інформаційний портал установи: кастомна WordPress-архітектура, багаторівнева навігація, SEO-структура та зручна CMS для редакційної команди без залучення розробника.",
    technical:
      "WordPress з кастомною темою. Багаторівневе меню (ПЦУ, Єпархія, Академія, Публікації, Відео). Лічильники переглядів і коментарів. Блоки популярних та пов'язаних матеріалів у sidebar. Оптимізована структура URL для SEO.",
    features: [
      "Стрічка новин з категоризацією",
      "Розділи парафій, храмів і духовенства",
      "Фото- та відеогалереї подій",
      "Адмін-панель для нетехнічних редакторів",
    ],
  },
  {
    id: "pershij",
    title: "Перший — регіональний новинний портал",
    subtitle: "Кастомна CMS на Symfony",
    url: "https://pershij.com.ua",
    type: "volunteer",
    visual: "media",
    stack: [
      "PHP",
      "Symfony",
      "MySQL",
      "CSRF Protection",
      "Custom CMS",
    ],
    accent: "#c41e3a",
    summary:
      "Високонавантажений регіональний медіа-портал Закарпаття без готових CMS — повністю кастомна архітектура під редакційні потреби.",
    technical:
      "Symfony backend з CSRF-захистом форм. Рубрики за районами (Ужгород, Мукачево, Хуст, Берегово) та загальноукраїнські розділи. Лічильники переглядів, блоки «Найцікавіше» і «Популярні новини». Власна брендована верстка без CMS-тем.",
    features: [
      "Кастомна редакційна панель і модерація",
      "Регіональна рубрикація та теги",
      "SEO-оптимізована віддача контенту",
      "Гнучкі шаблони для різних типів матеріалів",
    ],
  },
  {
    id: "grabart",
    title: "GrabArt",
    subtitle: "E-commerce + Telegram-бот",
    url: "https://grabart.com.ua",
    type: "volunteer",
    visual: "ecommerce",
    stack: [
      "React",
      "Next.js",
      "NestJS",
      "TypeScript",
      "Nova Poshta API",
      "Telegram Bot API",
    ],
    accent: "#0d9488",
    summary:
      "Корпоративний сайт і інтернет-магазин ортопедичних товарів: каталог, оплата, доставка та автоматизація через Telegram-бот.",
    technical:
      "Next.js frontend з SSR/SSG для SEO landing pages. NestJS REST API для каталогу, кошика і замовлень. Інтеграція платіжних API та Nova Poshta (відділення, розрахунок доставки). Telegram-бот для ТТН і сповіщень адміністраторів. Кастомна admin-panel.",
    features: [
      "Каталог, кошик, checkout з онлайн-оплатою",
      "Nova Poshta: відділення та розрахунок доставки",
      "Telegram-бот для ТТН і сповіщень",
      "Admin-panel для товарів і замовлень",
    ],
  },
  {
    id: "healthtech",
    title: "Мікробіом & ПТСР-скринінг",
    subtitle: "HealthTech платформа",
    type: "commercial",
    visual: "platform",
    nda: true,
    stack: [
      "TypeScript",
      "React",
      "Next.js",
      "NestJS",
      "Role-based Access",
      "Custom Algorithms",
    ],
    accent: "#6366f1",
    summary:
      "HealthTech-платформа під NDA: спроєктував модульну full-stack архітектуру (Next.js + NestJS) з RBAC, кастомною бізнес-логікою аналізу даних і безпечною інтеграцією в інфраструктуру замовника.",
    technical:
      "Next.js + NestJS microservice architecture. RBAC для пацієнтів, фахівців і адміністраторів. Кастомні алгоритми обробки лабораторних даних і формування рекомендацій. Модульна архітектура з інтеграцією в інфраструктуру замовника.",
    features: [
      "Role-based доступ для різних типів користувачів",
      "Модуль аналізу мікробіому та персональних висновків",
      "Алгоритми підбору харчування",
      "Інтеграція з існуючою інфраструктурою клієнта",
    ],
  },
  {
    id: "bro",
    title: "BRO — молодіжний онлайн-журнал",
    subtitle: "WordPress + Headless redesign",
    url: "https://bro.org.ua",
    stagingUrl: "https://bro-front.vercel.app",
    type: "volunteer",
    visual: "media",
    stack: ["WordPress", "Headless CMS", "React", "Next.js", "Vercel"],
    accent: "#f97316",
    summary:
      "Офіційний сайт молодіжного журналу Закарпаття та headless-редизайн з WordPress як CMS і окремим Next.js frontend на Vercel.",
    technical:
      "Production: WordPress з кастомною темою. Staging: headless-архітектура — WP REST API як content layer, Next.js frontend з ISR/SSG. Оновлений UI/UX, оптимізована мобільна верстка, деплой на Vercel з preview deployments.",
    features: [
      "Редакційна стрічка, рубрики, події",
      "Headless CMS + Next.js frontend",
      "Сучасний UI/UX редизайн",
      "Vercel deployment з edge caching",
    ],
  },
  {
    id: "medilex",
    title: "Medilex",
    subtitle: "Юридичні послуги + LMS медкурсів",
    url: "https://medilex.org.ua",
    type: "volunteer",
    visual: "education",
    stack: ["WordPress", "LMS", "Custom Plugins", "Custom Layout"],
    accent: "#0369a1",
    summary:
      "Корпоративний сайт юридичної компанії з LMS для курсів підвищення кваліфікації медичних працівників.",
    technical:
      "WordPress з кастомною темою та LMS-плагіном. Особисті кабінети слухачів, доступ до матеріалів курсів, прогрес-трекінг. Кастомні плагіни під специфіку медичної освіти. SEO для послуг компанії.",
    features: [
      "Розділи юридичних послуг",
      "LMS для медичних курсів",
      "Особисті кабінети слухачів",
      "Кастомна тема під бренд компанії",
    ],
  },
  {
    id: "usp",
    title: "Ukraine Strategic Partners",
    subtitle: "Консалтинг для міжнародного бізнесу",
    url: "https://usp-ukraine.com",
    type: "commercial",
    visual: "corporate",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "SEO",
      "i18n-ready",
    ],
    accent: "#0057b7",
    summary:
      "Корпоративна web-платформа для міжнародного консалтингу: Next.js SSR/SSG, семантична структура для глобального SEO, оптимізована продуктивність і UX для інвесторів і партнерів.",
    technical:
      "Сучасний SSR/SSG сайт з акцентом на міжнародну аудиторію (EN). Секції Why Ukraine, Recovery, Opportunities з parallax-візуалами. Форми зворотного зв'язку, семантична розмітка для SEO, оптимізовані Open Graph meta. Mobile-first responsive layout.",
    features: [
      "Презентація інвестиційних можливостей України",
      "Розділи про відновлення та стратегічні партнерства",
      "Контактні форми для міжнародних клієнтів",
      "SEO та швидке завантаження для глобальної аудиторії",
    ],
  },
  {
    id: "npe",
    title: "НП ЕЛЕКТРО",
    subtitle: "B2B електротехнічний каталог",
    url: "https://npe.com.ua",
    type: "commercial",
    visual: "industrial",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Forms",
      "Catalog UX",
    ],
    accent: "#eab308",
    summary:
      "B2B digital-каталог промислового виробника: структурований продуктовий каталог 0,4–35 кВ, lead-форми з валідацією, UX для складного технічного контенту та презентація повного циклу послуг компанії.",
    technical:
      "Next.js з каталогом продукції (КРП СН, низьковольтні щити, MCC, РЗА, SCADA). Фільтрація за категоріями напруги. Форми «Запит КП» та консультації з валідацією. Секції партнерів (Schneider, ABB, Eaton), клієнтів і сертифікації ДСТУ EN IEC 61439. Scroll-driven анімації та parallax для презентації складного B2B-контенту.",
    features: [
      "Каталог 500+ проєктів щорічно з фільтрами",
      "Форми запиту комерційних пропозицій",
      "Галузі: енергетика, промисловість, дата-центри, ритейл",
      "Повний цикл послуг: проектування → виробництво → сервіс",
    ],
  },
];
