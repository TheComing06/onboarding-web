# onboarding-web

Учебный проект для повторения основ веб-разработки. Здесь нет продукта, API или интерфейса: каждая тема оформляется как отдельный маленький файл с рабочим примером кода и краткими заметками. Формат простой — прочитал тему, написал пример, запустил, увидел результат, зафиксировал вывод в комментариях.

Язык: TypeScript. Скрипты выполняются в Node.js.

## Стек

| Инструмент                                    | Назначение                                                                            |
| --------------------------------------------- | ------------------------------------------------------------------------------------- |
| [TypeScript](https://www.typescriptlang.org/) | язык и типизация (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`) |
| Node.js                                       | среда выполнения собранных `.js` файлов                                               |
| npm                                           | установка зависимостей и запуск скриптов                                              |

Конфигурация компилятора — в [tsconfig.json](tsconfig.json): исходники в `src/`, сборка в `dist/`, включены `sourceMap`, `declaration` и `verbatimModuleSyntax`.

## Структура

```
.
├── src/
│   ├── index.ts              # общий вход, короткие проверки
│   ├── subjects/             # темы, по одной папке на тему
│   │   └── varConst/         # переменные/константы, типы, условия, функции, область видимости
│   │       └── index.ts
│   └── types/                # собственные типы и примеры type / interface
├── dist/                     # результат компиляции (в .gitignore)
├── package.json
└── tsconfig.json
```

Правило: одна тема — одна папка в `src/subjects/` со своим `index.ts`. Внутри файла темы разделяются функцией `logSeparator("Название темы")`, которая печатает заголовок зелёным, чтобы блоки было видно в консоли.

## Быстрый старт

```bash
npm install          # установка зависимостей
npx tsc              # компиляция src/ -> dist/
node dist/subjects/varConst/index.js   # запуск темы
```

Пересборку при каждой правке удобнее делать в режиме наблюдения:

```bash
npx tsc --watch
```

## Темы

Повторяю их блоками. Статус: `[ ]` — не разобрана, `[x]` — есть пример кода.

### Основы программирования

- [x] Переменные и константы
- [x] Типы данных
- [x] Условия и циклы
- [x] Функции и параметры
- [x] Область видимости
- [x] Массивы и объекты
- [x] Работа со строками
- [x] Обработка ошибок
- [x] Иммутабельность и мутабельность

### JavaScript / TypeScript

- [x] Основные типы JavaScript
- [x] `null`, `undefined`, `NaN`
- [x] `==` и `===`
- [x] `let`, `const`, `var`
- [x] Arrow functions
- [x] `this`
- [x] Деструктуризация, Spread, Rest
- [x] Array methods (`map`, `filter`, `reduce`, `find`)
- [x] Прототипы и классы — основы
- [x] `type` и `interface`
- [x] Union и Intersection Types
- [x] Generics
- [x] `any`, `unknown`, `never`
- [x] Type inference
- [x] Типизация функций и объектов

### Асинхронность и Node.js

- [x] Синхронный и асинхронный код
- [x] Event Loop — базовое понимание
- [x] Promises
- [x] `async`/`await`
- [x] Обработка ошибок в асинхронном коде
- [x] Параллельное и последовательное выполнение
- [x] Что такое Node.js
- [x] npm и `package.json`
- [x] Установка и управление зависимостями
- [x] Переменные окружения
- [x] Работа с файлами

### Основы Backend и HTTP

- [x] Клиент-серверная архитектура
- [x] HTTP и HTTPS
- [x] Методы HTTP
- [x] HTTP Status Codes
- [x] Headers, Body, Query Parameters
- [x] JSON
- [x] REST API
- [x] `GET`, `POST`, `PUT`, `PATCH`, `DELETE`
- [x] Cookies и Sessions — основы
- [x] Authentication и Authorization — различия
- [x] CORS — базовое понимание

### Linux и Bash

- [x] Файловая система Linux
- [x] Основные директории (`/home`, `/etc`, `/var`, `/tmp`)
- [x] Навигация: `cd`, `pwd`, `ls`
- [x] Работа с файлами: `cp`, `mv`, `rm`, `cat`, `touch`
- [x] Поиск: `find`, `grep`
- [x] Pipes и Redirects
- [x] Права доступа: `chmod`, `chown`
- [x] Пользователи и группы
- [x] Процессы: `ps`, `top`, `kill`
- [x] Переменные окружения
- [x] Основы Bash-скриптов
- [x] SSH — базовое понимание

### Docker

- [x] Что такое Docker и контейнеризация
- [x] Образы и контейнеры
- [x] `Dockerfile`
- [x] Основные инструкции `Dockerfile`
- [x] Docker CLI
- [x] Docker Compose
- [x] Volumes
- [x] Networks
- [x] Environment Variables
- [x] Просмотр логов и диагностика контейнеров

### Базы данных и SQL

- [x] Что такое реляционная база данных
- [x] Таблицы, строки, столбцы
- [x] Primary Key и Foreign Key
- [x] `SELECT`, `INSERT`, `UPDATE`, `DELETE`
- [x] `WHERE`, `ORDER BY`, `GROUP BY`
- [x] `JOIN`
- [x] Агрегатные функции
- [x] Индексы — базовое понимание
- [x] Транзакции — базовое понимание
- [x] SQL vs NoSQL

### Git

- [x] Git и GitHub/GitLab
- [x] Репозитории и коммиты
- [x] Ветки
- [x] `clone`, `pull`, `push`
- [x] `add`, `commit`, `status`
- [x] `merge` и `rebase`
- [x] Merge conflicts
- [x] `.gitignore`
- [x] Pull/Merge Requests

### Тестирование и отладка

- [x] Unit и Integration Testing
- [x] Зачем нужны тесты
- [x] Написание простых тестов
- [x] Assertions
- [x] Mocking — базовое понимание
- [x] Чтение ошибок и Stack Trace
- [x] Debugger и Breakpoints
- [x] Логирование

### Основы разработки и инструменты

- [x] Структура проекта
- [x] Модули и импорты
- [x] ESLint и Prettier
- [x] Работа с IDE
- [x] DevTools
- [x] Postman / Insomnia
- [x] Чтение документации
- [x] Code Review
- [x] Работа с чужим кодом

## Как добавляю новую тему

1. Создать папку `src/subjects/<название-темы>/index.ts`.
2. Написать минимальный пример, который что-то делает и печатает результат в консоль.
3. Смысловые блоки разделять вызовом `logSeparator("...")`.
4. Ссылку на источник (MDN, документация TypeScript, глава книги) оставлять комментарием над примером.
5. Отметить тему `[x]` в списке выше.

## Полезные ссылки

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [MDN JavaScript reference](https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference)
- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [TypeScript: TSConfig reference](https://www.typescriptlang.org/tsconfig)
