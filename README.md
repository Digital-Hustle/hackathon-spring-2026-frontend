# obCIdian

Frontend-приложение для работы с рабочими пространствами, загруженными источниками,
AI-чатом, заметками, аудио-материалами, отчётами и дополнительными studio-инструментами.

Проект построен на `React + TypeScript + Vite` и организован по `Feature-Sliced Design`,
чтобы бизнес-логика, API, UI и сценарии пользователя были разложены по понятным слоям и не
превращались в свалку.

## Что умеет приложение

- работать с `workspace`-карточками и историей пространств;
- загружать и обрабатывать `Source`-файлы;
- вести AI-диалог внутри workspace;
- создавать, редактировать и удалять заметки;
- генерировать аудио и отчёты;
- показывать studio-инструменты и дополнительные представления;
- поддерживать авторизацию, профиль пользователя, фото профиля, темы и локализацию.

## Технологии

### Core

- `React 19`
- `TypeScript`
- `Vite`
- `React Router`

### Data layer и API

- `@tanstack/react-query` для query/mutation, кеширования и invalidation
- `Axios` для HTTP-клиентов и интеграции с backend
- `Zustand` для локального клиентского state

### Forms и rich content

- `React Hook Form`
- `TipTap`

### UI и UX

- `Tailwind CSS 4`
- `Radix UI`
- `Lucide React`
- `react-hot-toast`
- `react-resizable-panels`
- `@xyflow/react` для mind map canvas

### Infrastructure

- `ESLint`
- `Prettier`
- `Husky`
- `lint-staged`

## Архитектура

Проект придерживается `Feature-Sliced Design`.

### Слои

- `app` — инициализация приложения, провайдеры, роутинг, глобальные стили
- `pages` — страницы и композиция экранов
- `widgets` — крупные блоки интерфейса
- `features` — пользовательские сценарии и действия
- `entities` — бизнес-сущности, их модели и минимальный UI/API
- `shared` — переиспользуемая инфраструктура, ui-kit, утилиты, константы, конфиг

### Почему такая структура

- UI не знает детали backend-контрактов
- бизнес-сценарии живут рядом со своей логикой
- сущности не разрастаются до уровня приложения
- публичные API модулей проходят через `index.ts`
- зависимости идут только сверху вниз:
  `pages -> widgets -> features -> entities -> shared`

## Структура проекта

```text
src/
├── app/
│   ├── providers/
│   ├── styles/
│   └── types/
├── pages/
│   ├── MainPage/
│   ├── WorkspacePage/
│   ├── ProfilePage/
│   ├── AudioPage/
│   ├── BriefPage/
│   └── ...
├── widgets/
│   ├── Navbar/
│   ├── SourcesPanel/
│   ├── StudioPanel/
│   ├── WorkspaceHistoryPanel/
│   ├── AuthWidget/
│   └── ...
├── features/
│   ├── create-workspace/
│   ├── edit-workspace/
│   ├── toggle-workspace-favorite/
│   ├── upload-source/
│   ├── toggle-source-context/
│   ├── send-workspace-request/
│   ├── manage-workspace-notes/
│   ├── edit-workspace-note/
│   ├── generate-audio/
│   ├── generate-brief/
│   ├── EditableProfileCard/
│   ├── ProfilePhotoUpload/
│   └── ...
├── entities/
│   ├── WorkSpace/
│   ├── Source/
│   ├── WorkspaceMessage/
│   ├── WorkspaceNote/
│   ├── WorkspaceAudio/
│   ├── WorkspaceBrief/
│   ├── Profile/
│   ├── ProfilePhoto/
│   └── ...
└── shared/
    ├── api/
    ├── assets/
    ├── config/
    ├── const/
    ├── hooks/
    ├── lib/
    ├── types/
    └── ui/
```

## Ключевые модули

### `entities`

Содержит бизнес-сущности и их базовую модель:

- `WorkSpace` — карточки и данные workspace
- `Source` — загруженные файлы и их статусы
- `WorkspaceMessage` — сообщения чата
- `WorkspaceNote` — заметки редактора
- `WorkspaceAudio` — аудио-материалы
- `WorkspaceBrief` — отчёты
- `Profile` / `ProfilePhoto` — профиль пользователя

### `features`

Содержит пользовательские сценарии:

- создание и обновление workspace
- переключение избранного
- загрузка и переключение источников
- отправка сообщений
- управление заметками
- генерация аудио и отчётов
- редактирование профиля и загрузка фото
- смена темы и языка

### `widgets`

Собирает сценарии и сущности в крупные интерфейсные блоки:

- `Navbar`
- `SourcesPanel`
- `StudioPanel`
- `WorkspaceHistoryPanel`
- `AuthWidget`
- `AppShell`

## Работа с данными

В проекте используется разделение на:

- `api/dto` — контракты backend
- `lib/mappers` — преобразование DTO в внутренние модели
- `api/queries` — query-хуки сущностей
- `features/*/api/mutations` — mutation-хуки пользовательских сценариев

Это помогает:

- не протаскивать сырые backend-ответы прямо в UI;
- централизовать работу с кешем;
- аккуратно делать optimistic update;
- проще поддерживать API-контракты и эволюцию backend.

## Запуск проекта

### 1. Установка зависимостей

```bash
npm ci
```

### 2. Запуск в development

По умолчанию браузер обращается к `/api` на том же адресе, а Vite
пересылает запросы в Gateway по адресу `http://127.0.0.1:5001`.
Если Gateway запущен на другом порту, задайте `API_PROXY_TARGET`
в `.env.local` или в окружении. Для прямого обращения к внешнему
Gateway можно задать `VITE_API_URL`; тогда на Gateway должен быть разрешён
CORS для адреса веб-клиента.

```bash
npm run dev
```

### 3. Сборка

```bash
npm run build
```

### 4. Предпросмотр production-сборки

Предпросмотр использует тот же прокси `/api`, что и development.

```bash
npm run preview
```

### 5. Запуск Docker-образа

Прокси Nginx использует `API_PROXY_TARGET=http://gateway-server:5001`.
Поместите frontend и Gateway в одну Docker-сеть или передайте
свой адрес Gateway через переменную окружения контейнера frontend.
`API_PROXY_TARGET` — это адрес, до которого должен достучаться сам
контейнер, а не браузер. Не включайте в него учётные данные.

## Полезные команды

```bash
npm run dev
npm run build
npm run typecheck
npm run lint
npm run lint:fix
npm run format
npm run format:fix
```

## Конвенции проекта

- код пишется на `TypeScript`
- импорты между слоями должны соблюдать FSD-направленность
- feature-специфичные мутации и use-case логика живут в `features`
- `entities` содержат только то, что действительно относится к бизнес-сущности
- общая инфраструктура выносится в `shared`
- публичная точка входа модуля — `index.ts`

## UI и продуктовые сценарии

Проект уже включает готовые сценарии для:

- авторизации и guard-маршрутов;
- загрузки файлов и polling по статусам;
- optimistic update для части мутаций;
- работы с editor-based заметками;
- генерации AI-аудио и текстовых отчётов;
- локализации интерфейса;
- тёмной и светлой темы.

## Дальнейшее развитие

Логичные направления для роста проекта:

- покрытие критичных flows автотестами;
- унификация всех API-клиентов под единый auth/refresh flow;
- более строгая проверка backend-контрактов;
- визуализация ошибок и observability;
- улучшение документации по env и деплою.
