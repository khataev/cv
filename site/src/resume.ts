export type Locale = 'en' | 'ru';
type Localized = Record<Locale, string>;
export type Period = [start: string, end: string]; // YYYY-MM or YYYY

type Role = {
  title: Localized;
  period?: Period;
  skills: (string | Localized)[];
  highlights: Localized[];
};

type Resume = {
  name: Localized;
  role: string;
  location: Localized;
  email: string;
  links: Record<string, string>;
  about: Localized[];
  skills: string[];
  work: {
    company: string | Localized;
    url?: string;
    period: Period;
    description?: Localized;
    roles: Role[];
  }[];
  projects: { name: string; url: string; description: Localized; stack: string }[];
  education: { school: Localized; degree: Localized; year: number };
  courses: {
    title: string | Localized;
    provider: Localized;
    period: [string] | Period;
    certificates: string[];
  }[];
};

const rubyDeveloper = { ru: 'Ruby-разработчик', en: 'Ruby Developer' };

// About paragraphs, descriptions and highlights support inline Markdown.
export const cv: Resume = {
  name: { ru: 'Андрей Хатаев', en: 'Andrey Khataev' },
  role: 'Full-stack Engineer',
  location: { ru: 'Москва, Россия', en: 'Moscow, Russia' },
  email: 'khataev@gmail.com',
  links: {
    GitHub: 'https://github.com/khataev',
    LinkedIn: 'https://www.linkedin.com/in/andrey-khataev/',
    Telegram: 'https://t.me/khataev',
  },
  about: [
    {
      ru: 'Больше девяти лет разрабатываю веб-приложения на **Ruby on Rails** и **React**. Работал над банковскими продуктами и платформой клинических исследований. В Clario руководил командой из четырёх инженеров.',
      en: 'I’ve spent over nine years building web applications with **Ruby on Rails** and **React**. I’ve worked on banking products and a clinical trial platform. At Clario, I led a team of four engineers.',
    },
    {
      ru: 'С мая 2026 года занимаюсь собственными проектами и экспериментирую с агентной разработкой. Помимо Ruby, рассматриваю проекты на TypeScript, Python и Go.',
      en: 'Since May 2026, I’ve been working on my own projects and experimenting with AI coding agents. Alongside Ruby, I’m open to projects in TypeScript, Python and Go.',
    },
  ],
  skills: ['Ruby on Rails', 'TypeScript', 'React', 'React Native', 'PostgreSQL', 'MySQL', 'Sidekiq', 'RabbitMQ', 'Docker', 'AWS', 'GitLab CI/CD', 'Python'],
  work: [
    {
      company: '4Create',
      url: 'https://4createsoft.com/',
      period: ['2020-10', '2026-04'],
      description: {
        ru: 'Trial Application Platform (TAP) - платформа для клинических исследований, обслуживающая десятки тысяч пользователей и сотни исследований. Проект для компании [Clario](https://clario.com/)',
        en: 'Trial Application Platform (TAP) supports tens of thousands of users across hundreds of clinical trials. Project for [Clario](https://clario.com/)',
      },
      roles: [
        {
          title: { ru: 'Старший фулстек-разработчик / Тимлид · TAP Mobile', en: 'Senior Full-stack Engineer / Team Lead · TAP Mobile' },
          period: ['2024-10', '2026-04'],
          skills: ['React Native', 'TypeScript', 'Ruby on Rails', 'Sidekiq', 'Docker', 'GitLab CI/CD'],
          highlights: [
            {
              ru: 'Вместе с Engineering manager собрал команду для создания мобильного приложения на React Native (4 инженера)',
              en: 'Worked with the engineering manager to assemble a team of four engineers to build a React Native app',
            },
            {
              ru: 'Помогал PO формировать бэклог и планировать спринты; знакомил команду с основным приложением и проводил онбординг; вёл технические совещания по архитектуре и техдолгу, документировал принятые решения',
              en: 'Helped the product owner shape the backlog and plan sprints, onboarded the team to the main application, led technical discussions on architecture and technical debt, and documented decisions',
            },
            {
              ru: 'Адаптировал мобильное приложение, работающее с сессионным Rails API, под требования службы безопасности',
              en: 'Adapted the mobile app to meet the security team’s requirements while using session-based authentication with the Rails API',
            },
            {
              ru: 'Моей команде удалось выполнить поставленную задачу по созданию MVP, преодолев множество проблем и вызовов таких как: эффективная загрузка больших файлов в условиях ограниченных ресурсов мобильного устройства с возможностью продолжения после прерывания; соответствие требованиям отдела безопасности; сжатые сроки итп. Кульминацией стало создание функциональности для ведения больных с дерматологическим заболеванием, позволявшее отслеживать его прогресс.',
              en: 'My team delivered the MVP on a tight schedule while meeting security requirements and enabling efficient, resumable uploads of large files on resource-constrained mobile devices. Our final milestone was a feature that let clinicians manage patient care and track the progression of a skin condition over time.',
            },
          ],
        },
        {
          title: { ru: 'Старший фулстек-разработчик · TAP', en: 'Senior Full-stack Developer · TAP' },
          period: ['2020-10', '2024-10'],
          skills: ['Ruby on Rails', 'Trailblazer', 'Sidekiq', 'MySQL', 'React', 'TypeScript', 'AWS'],
          highlights: [
            {
              ru: 'Разрабатывал бизнес-логику приложения на Trailblazer, проводил масштабные миграции кодовой базы на новые версии библиотек, переписывал фронт с Backbone на React, мигрировал тупиковую ветвь API с Grape на Rails API',
              en: 'Implemented business logic with Trailblazer, upgraded libraries across large parts of the codebase, rewrote the frontend in React to replace Backbone, and migrated a legacy API branch from Grape to Rails API',
            },
            {
              ru: 'Ускорил множество эндпоинтов за счет точечного профилирования (rack mini profiler flamegaphs + speedscope)',
              en: 'Improved response times across numerous endpoints by profiling them with rack-mini-profiler and analyzing flame graphs in Speedscope',
            },
            {
              ru: 'Реализовывал более масштабные оптимизации: за счет переосмысления структуры данных, их частичной денормализации и вынесения сложных расчетов в фоновые задачи удалось добиться моментального отклика страниц и дашбордов со сводными показателями, которые раньше расчитывали их на лету',
              en: 'Redesigned and selectively denormalized the data model and moved complex calculations to background jobs. Pages and dashboards that previously computed summary metrics on the fly now responded instantly',
            },
            {
              ru: 'Разработал React компонент для настройки расписания периодических задач на базе библиотек реализующих [RFC-5545](https://www.rfc-editor.org/rfc/rfc5545.html)',
              en: 'Built a React component for scheduling recurring tasks using libraries that implement [RFC-5545](https://www.rfc-editor.org/rfc/rfc5545.html) recurrence rules',
            },
            {
              ru: 'Руководил рефакторингом модуля отчетности: переработал архитектуру сервиса получения данных, сократив время генерации отчётов на порядок. Вместе с командой переосмыслили UI для удобства пользователя',
              en: 'Led the refactoring of the reporting module, redesigning the data retrieval service to cut report generation time by a factor of ten. Worked with the team to make the reporting interface easier to use',
            },
            {
              ru: 'Дежурства, подготовка релизов, деплои',
              en: 'Participated in the on-call rotation, prepared releases and handled deployments',
            },
            {
              ru: 'Руководил восстановлением данных после случайного удаления на продакшене',
              en: 'Led data recovery after an accidental deletion in production',
            },
          ],
        },
      ],
    },
    {
      company: 'Balance Platform',
      url: 'https://balance-pl.ru/',
      period: ['2017-12', '2020-09'],
      description: {
        ru: 'Ипотечные сервисы и конвейры',
        en: 'Mortgage services and loan origination pipelines',
      },
      roles: [{
        title: rubyDeveloper,
        skills: ['Ruby on Rails', 'RabbitMQ', { ru: 'микросервисная архитектура', en: 'microservice architecture' }, 'PostgreSQL'],
        highlights: [
          {
            ru: 'Разработал личный кабинет внешнего сотрудника на базе https://adminlte.io/, создавал внутренние админки с помощью ActiveAdmin',
            en: 'Built a self-service portal for external staff using [AdminLTE](https://adminlte.io/) and internal admin panels using ActiveAdmin',
          },
          {
            ru: 'Разработал прокси сервис для общения асинхронного BPM с HTTP сервисом кредитных историй Grifid',
            en: 'Built a proxy to connect an asynchronous BPM system to Grifid’s HTTP API for credit histories',
          },
          {
            ru: 'Разрабатывал отчетность, метрики и дашборды для Grafana',
            en: 'Developed reports, metrics and dashboards for Grafana',
          },
          {
            ru: 'Переводил монолитное приложение на микросервисную архитектуру с успешным пилотным проектом',
            en: 'Ran a successful pilot as part of a migration from a monolith to microservices',
          },
          {
            ru: 'Разрабатывал корпоративные Ruby gem-ы',
            en: 'Developed internal Ruby gems',
          },
        ],
      }],
    },
    {
      company: { ru: 'Сила Знания / Progress Soft', en: 'Power of Knowledge / Progress Soft' },
      period: ['2016-11', '2017-12'],
      description: { ru: 'Проект "Электронная очередь"', en: 'Project "Electronic queue"' },
      roles: [{
        title: rubyDeveloper,
        skills: ['Ruby on Rails', 'Sidekiq', 'PostgreSQL', 'Drone CI'],
        highlights: [
          {
            ru: 'Внедрил политики безопасности для пользователей приложения: время жизни сессии, лимит неудачных попыток входа c блокировкой и восстановлением доступа итд.',
            en: 'Implemented session timeouts, account lockouts after repeated failed login attempts, and account recovery',
          },
          {
            ru: 'Внедрил практику написания тестов и CI/CD на базе Drone.io',
            en: 'Introduced testing practices and CI/CD using Drone.io',
          },
          {
            ru: 'Стабилизировал бэкенд сервиса выдачи ипотеки после смены команды на стадии выхода в прод',
            en: 'Stabilized the backend of a mortgage origination service after a team change during the production rollout',
          }
        ],
      }],
    },
    {
      company: { ru: 'Программные Системы и Технологии', en: 'Programm Systems & Technologies' },
      period: ['2004', '2016'],
      roles: [{
        title: { ru: 'Разработчик банковского ПО', en: 'Banking Software Developer' },
        skills: ['C#', 'WPF', 'XAML', 'Oracle', 'SQL', 'PL/SQL', 'CruiseControl.NET'],
        highlights: [
          { ru: 'Разрабатывал отчеты отчеты на базе SQL и Crystal Reports', en: 'Developed reports using SQL and Crystal reports'},
          {
            ru: 'Создавал хранимые процедуры для массовой обработки и выгрузки данных: автоматическая проверка клиентской базы по спискам нежелательных клиентов и экстремистов, выгрузки в ФНС',
            en: 'Developed stored procedures for bulk data processing and exports, including automated screening against lists of extremists and data exports to the Federal Tax Service',
          },
          { ru: 'Разрабатывал десктопное приложение на C# и WPF', en: 'Developed a desktop application using C# and WPF' },
          { ru: 'Настроил и поддерживал CI (CruiseControl.NET)', en: 'Set up and maintained CI (CruiseControl.NET)' },
          {
            ru: 'Начинал с IT-поддержки в отделении Пенсионного фонда во время учёбы в университете',
            en: 'Started my career in IT support at the Astrakhan Pension Fund office while studying at university',
          },
        ],
      }],
    },
  ],
  projects: [
    {
      name: 'Eazy NDFL',
      url: 'https://eazy-ndfl.com/',
      description: {
        ru: 'Сервис налоговой отчётности для инвесторов. Как соавтор отвечаю за всю техническую часть. С 2021 года — 2 000 пользователей и 1 500 заказов.',
        en: 'A tax reporting service for investors. As co-creator, I handle all engineering and infrastructure. Since 2021, the service has reached 2,000 users and processed 1,500 orders.',
      },
      stack: 'Ruby on Rails, React, RabbitMQ',
    },
    {
      name: 'HMBee Bot',
      url: 'https://github.com/khataev/hmbee-bot',
      description: {
        ru: 'Консольная утилита для импорта банковских операций в сервис личного бюджета Honey Money.',
        en: 'A command-line tool that imports bank transactions into Honey Money, a personal budgeting app.',
      },
      stack: 'TypeScript, Node.js, Vitest',
    },
    {
      name: 'Archon Pipeline',
      url: 'https://khataev.github.io/archon-pipeline-showcase/',
      description: {
        ru: 'Демонстрация цикла агентной разработки от карточки в трекере до реализации и независимой проверки изменений в pull request.',
        en: 'A demo of AI coding agents taking a task from an issue tracker through implementation and independent pull request review.',
      },
      stack: 'Archon, OpenSpec, Planka',
    },
    {
      name: 'Yandex Speedtest',
      url: 'https://github.com/khataev/yandex-speedtest-python',
      description: {
        ru: 'Консольная утилита для измерения скорости интернета на базе API Интернетометра от Яндекса',
        en: 'Cli utility for measuring internet connection speed on top of API of Yandex Internetometer'
      },
      stack: 'Python'
    }
  ],
  courses: [
    {
      title: { ru: 'Профессиональная разработка на Ruby on Rails', en: 'Professional Ruby on Rails Development' },
      provider: { ru: 'Thinknetica (Москва, онлайн)', en: 'Thinknetica (Moscow, online)' },
      period: ['2016-05'],
      certificates: [],
    },
    {
      title: 'Machine Learning',
      provider: { ru: 'Стэнфордский университет / Coursera', en: 'Stanford University / Coursera' },
      period: ['2015-05'],
      certificates: ['https://www.coursera.org/api/legacyCertificates.v1/spark/statementOfAccomplishment/973756~3981933/pdf'],
    },
    {
      title: 'CS169.1x / CS169.2x: Software as a Service',
      provider: { ru: 'Калифорнийский университет в Беркли / edX', en: 'University of California, Berkeley / edX' },
      period: ['2013-11', '2013-12'],
      certificates: [
        'https://s3.amazonaws.com/verify.edx.org/downloads/9f8c2914f62f4f8fbbfcb1e14358e833/Certificate.pdf',
        'https://s3.amazonaws.com/verify.edx.org/downloads/cdb708d5884c4295bee80473b58cc55a/Certificate.pdf',
      ],
    },
  ],
  education: {
    school: { ru: 'Астраханский государственный технический университет', en: 'Astrakhan State Technical University' },
    degree: { ru: 'Бакалавр прикладной информатики в экономике', en: 'Bachelor’s degree in Applied Informatics in Economics' },
    year: 2005,
  },
};
