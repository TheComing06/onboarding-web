# onboarding-web

Учебный проект для повторения основ веб-разработки. Здесь нет продукта, API или интерфейса: каждая тема оформляется как отдельный маленький файл с рабочим примером кода и краткими заметками. Формат простой — прочитал тему, написал пример, запустил, увидел результат, зафиксировал вывод в комментариях.

Язык: TypeScript. Скрипты выполняются в Node.js.

## Стек

| Инструмент | Назначение |
| --- | --- |
| [TypeScript](https://www.typescriptlang.org/) | язык и типизация (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`) |
| Node.js | среда выполнения собранных `.js` файлов |
| npm | установка зависимостей и запуск скриптов |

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
- [ ] Массивы и объекты
- [ ] Работа со строками
- [ ] Обработка ошибок
- [ ] Иммутабельность и мутабельность

### JavaScript / TypeScript

- [x] Основные типы JavaScript
- [x] `null`, `undefined`, `NaN`
- [ ] `==` и `===`
- [x] `let`, `const`, `var`
- [x] Arrow functions
- [ ] `this`
- [ ] Деструктуризация, Spread, Rest
- [ ] Array methods (`map`, `filter`, `reduce`, `find`)
- [ ] Прототипы и классы — основы
- [ ] `type` и `interface`
- [ ] Union и Intersection Types
- [x] Generics
- [ ] `any`, `unknown`, `never`
- [x] Type inference
- [ ] Типизация функций и объектов

### Асинхронность и Node.js

- [ ] Синхронный и асинхронный код
- [ ] Event Loop — базовое понимание
- [ ] Promises
- [ ] `async`/`await`
- [ ] Обработка ошибок в асинхронном коде
- [ ] Параллельное и последовательное выполнение
- [ ] Что такое Node.js
- [ ] npm и `package.json`
- [ ] Установка и управление зависимостями
- [ ] Переменные окружения
- [ ] Работа с файлами

### Основы Backend и HTTP

- [ ] Клиент-серверная архитектура
- [ ] HTTP и HTTPS
- [ ] Методы HTTP
- [ ] HTTP Status Codes
- [ ] Headers, Body, Query Parameters
- [ ] JSON
- [ ] REST API
- [ ] `GET`, `POST`, `PUT`, `PATCH`, `DELETE`
- [ ] Cookies и Sessions — основы
- [ ] Authentication и Authorization — различия
- [ ] CORS — базовое понимание

### Linux и Bash

- [ ] Файловая система Linux
- [ ] Основные директории (`/home`, `/etc`, `/var`, `/tmp`)
- [ ] Навигация: `cd`, `pwd`, `ls`
- [ ] Работа с файлами: `cp`, `mv`, `rm`, `cat`, `touch`
- [ ] Поиск: `find`, `grep`
- [ ] Pipes и Redirects
- [ ] Права доступа: `chmod`, `chown`
- [ ] Пользователи и группы
- [ ] Процессы: `ps`, `top`, `kill`
- [ ] Переменные окружения
- [ ] Основы Bash-скриптов
- [ ] SSH — базовое понимание

### Docker

- [ ] Что такое Docker и контейнеризация
- [ ] Образы и контейнеры
- [ ] `Dockerfile`
- [ ] Основные инструкции `Dockerfile`
- [ ] Docker CLI
- [ ] Docker Compose
- [ ] Volumes
- [ ] Networks
- [ ] Environment Variables
- [ ] Просмотр логов и диагностика контейнеров

### Базы данных и SQL

- [ ] Что такое реляционная база данных
- [ ] Таблицы, строки, столбцы
- [ ] Primary Key и Foreign Key
- [ ] `SELECT`, `INSERT`, `UPDATE`, `DELETE`
- [ ] `WHERE`, `ORDER BY`, `GROUP BY`
- [ ] `JOIN`
- [ ] Агрегатные функции
- [ ] Индексы — базовое понимание
- [ ] Транзакции — базовое понимание
- [ ] SQL vs NoSQL

### Git

- [ ] Git и GitHub/GitLab
- [ ] Репозитории и коммиты
- [ ] Ветки
- [ ] `clone`, `pull`, `push`
- [ ] `add`, `commit`, `status`
- [ ] `merge` и `rebase`
- [ ] Merge conflicts
- [ ] `.gitignore`
- [ ] Pull/Merge Requests

### Тестирование и отладка

- [ ] Unit и Integration Testing
- [ ] Зачем нужны тесты
- [ ] Написание простых тестов
- [ ] Assertions
- [ ] Mocking — базовое понимание
- [ ] Чтение ошибок и Stack Trace
- [ ] Debugger и Breakpoints
- [ ] Логирование

### Основы разработки и инструменты

- [ ] Структура проекта
- [ ] Модули и импорты
- [ ] ESLint и Prettier
- [ ] Работа с IDE
- [ ] DevTools
- [ ] Postman / Insomnia
- [ ] Чтение документации
- [ ] Code Review
- [ ] Работа с чужим кодом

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
