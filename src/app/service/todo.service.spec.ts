import { TestBed } from '@angular/core/testing';

import { Todo } from '../model/todo';
import { TodoService } from './todo.service';

describe('TodoService', () => {
  let service: TodoService;

  const makeTodo = (id: string, title: string): Todo => ({
    id,
    title,
    isComplete: false,
    date: new Date(),
  });

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TodoService);
  });

  it('starts with the two sample tasks', () => {
    let todos: Todo[] = [];
    service.getTodos().subscribe((t) => (todos = t));

    expect(todos.map((t) => t.id)).toEqual(['111', '222']);
  });

  it('adds a task to the end of the list', () => {
    service.addTodo(makeTodo('333', 'write tests'));

    expect(service.todos.length).toBe(3);
    expect(service.todos[2].title).toBe('write tests');
  });

  it('toggles a task between done and not done', () => {
    const first = service.todos[0];
    expect(first.isComplete).toBeFalse();

    service.changeStatus(first);
    expect(first.isComplete).toBeTrue();

    service.changeStatus(first);
    expect(first.isComplete).toBeFalse();
  });

  it('deletes the task that was clicked, not another one', () => {
    service.addTodo(makeTodo('333', 'third'));

    service.deleteTodo(service.todos[1]);

    expect(service.todos.map((t) => t.id)).toEqual(['111', '333']);
  });

  it('leaves the list alone when the task is not in it', () => {
    service.deleteTodo(makeTodo('does-not-exist', 'ghost'));

    expect(service.todos.length).toBe(2);
  });
});
