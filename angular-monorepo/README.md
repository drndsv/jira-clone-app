# Jira Clone

## Технологии

* Angular
* Nx
* RxJS
* Taiga UI

---

## Установка и запуск

```bash
npm install
```

## Запуск приложения

```bash
nx serve jira-app
```

После запуска приложение будет доступно по адресу:

```txt
http://localhost:4200
```

## Линтинг и форматирование

```bash
    npm run lint:fix
    npm run format
```
---
## Основной функционал

### Проекты

* `/projects` — список проектов
* `/projects/:id` — информация о проекте
* `/projects/:id/issues` — задачи проекта

---

### Задачи

* `/browse/:issueKey`
  Пример: `/browse/ABC-1`

`issueKey` формируется как:

```txt
{projectId}-{issueId}
```

---

### Администрирование

* `/admin/users` — список пользователей
* `/admin/users/:id` — детали пользователя

Эти страницы защищены через guard:

* доступ имеют только `admin` и `teamlead`

---

### Авторизация

* `/login` — страница авторизации 

Если пользователь не авторизован — происходит редирект на `/login`.

---

### 404

* Любой неизвестный маршрут ведёт на страницу 404

---

## Текущий пользователь

Пользователь задаётся в:

```txt
src/app/core/services/auth.service.ts
```

### Как протестировать роли

Изменить пользователя:

```ts
USERS_MOCK[0] // admin
USERS_MOCK[1] // teamlead
USERS_MOCK[2] // member
null          // не авторизован
```
