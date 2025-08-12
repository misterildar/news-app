## News Media Holding — лента новостей

Коротко: SPA на React + TypeScript с бесконечной прокруткой. Данные из `https://dummyjson.com/posts`. Состояние — Redux Toolkit, UI — Ant Design, стили — SCSS-модули. Архитектура — FSD.

### Быстрый старт

```bash
npm i
npm start
```

Откройте `http://localhost:3000`.

### Скрипты

```bash
npm start      # дев-сервер
npm run build  # продакшн-сборка
npm test       # jest (preconfig CRA)
```

### Технологии

- React 19, TypeScript
- @reduxjs/toolkit, react-redux
- axios, react-intersection-observer
- Ant Design 5, SCSS Modules

### Особенности

- Бесконечная прокрутка (пакеты по 10)
- Состояния загрузки/ошибки/пусто (AntD: Spin/Alert/Empty)
- Дедупликация постов по `id`

### Структура

```
src/
  app/                    # точка входа, глобальные стили
  entities/news/{model,ui}
  shared/{api,lib,styles,ui}
  widgets/news-feed/
```

### Ключевые файлы

- `src/shared/api/news.ts` — `newsApi.getNews(limit, skip)`, базовый URL: `https://dummyjson.com`
- `src/shared/lib/store.ts` — `configureStore`, `RootState`, `AppDispatch`
- `src/entities/news/model/news-slice.ts` — `fetchNews`, `news/loading/error/hasMore/skip`
- `src/widgets/news-feed/ui/news-feed.tsx` — инфинит-скролл (`useInView`)

### Конфигурация

- Переменные окружения не требуются
- Сменить API: `API_BASE_URL` в `src/shared/api/news.ts`
- Алиасы путей: `tsconfig.json` (`@/...`)

— Коротко и по делу. Для деталей см. код по путям выше.
