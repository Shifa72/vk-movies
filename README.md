# VK Movies — приложение для просмотра фильмов

Тестовое задание для стажировки VK (Frontend-разработчик).

## Технологии

- **React 19** + **TypeScript**
- **Vite** — сборка
- **Material UI** — UI компоненты
- **React Router** — маршрутизация
- **Axios** — HTTP запросы
- **Kinopoisk API** — данные о фильмах

## Возможности

1. **Каталог фильмов** — список с infinite scroll (50 фильмов за раз)
2. **Фильтры** — по жанру, рейтингу и году (от 1990), параметры в URL
3. **Страница фильма** — постер, название, описание, рейтинг, премьера, жанры
4. **Избранное** — отдельная страница, сохранение в localStorage, модальное окно подтверждения при добавлении
5. **Сравнение** — до 2 фильмов, таблица: название, год, рейтинг, жанры, длительность

## Запуск

### 1. Установка зависимостей

```bash
npm install
```

### 2. Получение API ключа

Токен Kinopoisk API нужно получить в Telegram-боте: [@kinopoiskdev_bot](https://t.me/kinopoiskdev_bot) или [@poiskkinodev_bot](https://t.me/poiskkinodev_bot).

### 3. Настройка переменных окружения

В проекте есть файл `.env.default` со всеми переменными и значениями по умолчанию. Скопируйте его в `.env` и укажите свой API-ключ:

```bash
cp .env.default .env
```

Переменные:
| Переменная | Описание | По умолчанию |
|------------|----------|--------------|
| `VITE_KINOPOISK_API_KEY` | API-ключ (обязательно) | — |
| `VITE_KINOPOISK_API_URL` | Базовый URL API | `https://api.poiskkino.dev` |

### 4. Запуск приложения

```bash
npm run dev
```

Приложение будет доступно по адресу http://localhost:5173

### Сборка для продакшена

```bash
npm run build
npm run preview
```

## Деплой на GitHub Pages

### Шаг 1: Создание репозитория

На GitHub создайте новый репозиторий **vk-movies** (пустой, без README).

### Шаг 2: Первый push

```bash
cd vk-movies
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/Shifa72/vk-movies.git
git push -u origin main
```

### Шаг 3: Деплой

Убедитесь, что в `.env` указан `VITE_KINOPOISK_API_KEY`, затем:

```bash
npm run deploy
```

### Шаг 4: Включение GitHub Pages

В репозитории: **Settings → Pages → Build and deployment**:
- **Source**: Deploy from a branch
- **Branch**: `gh-pages` / `/(root)`

Сайт будет доступен по адресу: **https://shifa72.github.io/vk-movies/**

### Вариант 2: Автодеплой через GitHub Actions

1. В репозитории: **Settings → Secrets and variables → Actions** → добавьте секрет `VITE_KINOPOISK_API_KEY` с вашим токеном.
2. **Settings → Pages** → Source: **GitHub Actions**.
3. При каждом push в `main`/`master` проект автоматически соберётся и задеплоится.

## Структура проекта

```
src/
├── api/           # работа с Kinopoisk API
├── components/    # UI компоненты
├── hooks/         # кастомные хуки (useFavorites, useComparison, useMovies)
├── pages/         # страницы приложения
├── types/         # TypeScript типы
└── utils/         # вспомогательные функции
```

## Маршруты

- `/` — каталог фильмов
- `/movie/:id` — страница фильма
- `/favorites` — избранное
- `/compare` — сравнение фильмов
