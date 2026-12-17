# Angular To-Do App

**A to-do list built with Angular and TypeScript: add tasks, mark them done or undone, and delete them, organised into components, a service and a typed model.**

![Angular](https://img.shields.io/badge/Angular_12-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![RxJS](https://img.shields.io/badge/RxJS-B7178C?logo=reactivex&logoColor=white)

**[Live demo](https://ngtodoapp.netlify.app/)**

<!-- Add a screenshot here once you have one, e.g. ![To-Do App](docs/screenshot.png) -->

## Features

- Add a task with a title
- Toggle a task between done and not done
- Delete a task

## Architecture

```mermaid
flowchart TD
    A["AppComponent"] --> H["HeaderComponent"]
    A --> T["TodosComponent<br/>list, toggle, delete"]
    A --> F["TodoFormComponent<br/>add a task"]
    T --> S["TodoService<br/>in-memory list, Observables"]
    F --> S
    S --> M["Todo model<br/>id · title · date · isComplete"]
```

## Getting started

```bash
git clone https://github.com/koolgokul22/AngularToDoApp.git
cd AngularToDoApp
npm install
npx ng serve                    # http://localhost:4200
```

## Project structure

```
src/app/
  components/todo-form/   add-task form
  components/todos/       task list
  layout/header/          header
  service/todo.service.ts task state
  model/todo.ts           Todo type
```

## Roadmap

- Save tasks in localStorage so they survive a reload
