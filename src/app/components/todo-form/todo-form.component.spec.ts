import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';

import { TodoService } from '../../service/todo.service';
import { TodoFormComponent } from './todo-form.component';

describe('TodoFormComponent', () => {
  let component: TodoFormComponent;
  let fixture: ComponentFixture<TodoFormComponent>;
  let service: TodoService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormsModule],
      declarations: [TodoFormComponent],
      providers: [TodoService],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TodoFormComponent);
    component = fixture.componentInstance;
    service = TestBed.inject(TodoService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('adds a new, not-done task with the typed title', () => {
    component.todoTitle = 'buy milk';
    component.addTodo();

    const added = service.todos[service.todos.length - 1];
    expect(service.todos.length).toBe(3);
    expect(added.title).toBe('buy milk');
    expect(added.isComplete).toBeFalse();
    expect(added.id).toBeTruthy();
  });

  it('empties the input after adding a task', () => {
    component.todoTitle = 'buy milk';
    component.addTodo();

    expect(component.todoTitle).toBe('');
  });

  it('gives each new task its own id', () => {
    component.todoTitle = 'one';
    component.addTodo();
    component.todoTitle = 'two';
    component.addTodo();

    const [a, b] = service.todos.slice(-2);
    expect(a.id).not.toEqual(b.id);
  });
});
