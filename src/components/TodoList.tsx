import type { Todo } from '../types';
import { useLang } from '../context/LangContext';
import { TodoItem } from './TodoItem';
import s from '../styles/App.module.css';

interface Props {
  todos: Todo[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export function TodoList({ todos, onToggle, onDelete }: Props) {
  const { t } = useLang();

  if (todos.length === 0) {
    return <div className={s.empty}>{t.empty}</div>;
  }

  return (
    <div className={s.todoList}>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
