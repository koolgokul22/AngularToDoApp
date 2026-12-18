import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { TodoService } from 'src/app/service/todo.service';
import { TodosComponent } from './todos.component';

describe('TodosComponent', () => {
  let component: TodosComponent;
  let fixture: ComponentFixture<TodosComponent>;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FontAwesomeModule],
      declarations: [TodosComponent],
      providers: [TodoService],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TodosComponent);
    component = fixture.componentInstance;
    el = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows one row per task', () => {
    expect(el.querySelectorAll('li').length).toBe(2);
    expect(el.textContent).toContain('Learn Javascript');
  });

  it('removes the clicked row when its trash icon is pressed', () => {
    const icons = el.querySelectorAll('fa-icon');
    (icons[0] as HTMLElement).click();
    fixture.detectChanges();

    const rows = el.querySelectorAll('li');
    expect(rows.length).toBe(1);
    expect(el.textContent).not.toContain('Learn Javascript');
    expect(el.textContent).toContain('Learn Webscript');
  });

  it('marks a task done when its checkbox changes', () => {
    const box = el.querySelector('input[type=checkbox]') as HTMLInputElement;
    box.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    expect(component.todos[0].isComplete).toBeTrue();
    expect(el.querySelector('.completedTodo')).not.toBeNull();
  });
});
