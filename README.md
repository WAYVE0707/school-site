# Онлайн-школа — сайт

Личный проект: публичный сайт школы, дальше — личный кабинет, оплата, Telegram-бот.

## Структура

```
school/
├── app/            # сам сайт: Vite + React + TypeScript
│   ├── src/
│   │   ├── content.ts      # ВСЕ тексты, цены, курсы, афиша, FAQ — правится здесь
│   │   ├── styles.css      # дизайн-система (референс Stripe)
│   │   ├── App.tsx
│   │   └── components/     # Nav, Hero, Courses, Method, Events, Faq, Footer...
│   └── index.html
├── design/         # три варианта дизайна (A — Claude, B — Linear, C — Stripe) + скриншоты
├── docs/           # бриф и журнал решений (00-brief, 01-decisions)
└── render.yaml     # конфиг деплоя на Render (static site)
```

## Локальный запуск

```bash
cd app
npm install
npm run dev      # http://localhost:5173
npm run build    # сборка в app/dist
```

## Как менять контент

Тексты, курсы, цены, афиша, вопросы — всё в `app/src/content.ts`. Вёрстку трогать не нужно.
Стили и цвета — `app/src/styles.css`, переменные в `:root`.

## Деплой

Вариант 1 — Render Static Site (бесплатно, авто-деплой при пуше):

1. Dashboard → **New → Static Site** → подключить этот репозиторий.
2. Branch: `main`, Root Directory: `app`.
3. Build Command: `npm ci && npm run build`, Publish Directory: `dist`.
4. Deploy → сайт живёт на `<имя>.onrender.com`, свой домен добавляется в Settings → Custom Domains.

Вариант 2 — Blueprint: в Render **New → Blueprint**, выбрать репозиторий, `render.yaml` уже описывает всё.

## Что дальше (техническая часть)

- Платёжный слой: сначала самозанятость (НПД), потом ИП — реквизиты и провайдер в конфиге, не в коде.
- Личный кабинет ученика, выдача доступов по вебхуку оплаты.
- Telegram-бот: напоминания, поддержка, рассылки.
- Документы: оферта, политика ПДн (152-ФЗ), чеки (54-ФЗ).
