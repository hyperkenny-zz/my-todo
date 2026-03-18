import type { Todo, Priority } from '../types';
import { useLang } from '../context/LangContext';
import s from '../styles/App.module.css';

const priorityClass: Record<Priority, string> = {
  high: s.priorityHigh,
  medium: s.priorityMedium,
  low: s.priorityLow,
};

interface Props {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export function TodoItem({ todo, onToggle, onDelete }: Props) {
  const { t } = useLang();
  return (
    <div className={`${s.todoItem} ${todo.done ? s.todoItemDone : ''}`}>
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
      />
      <span className={`${s.todoText} ${todo.done ? s.todoTextDone : ''}`}>
        {todo.text}
      </span>
      <span className={`${s.priorityBadge} ${priorityClass[todo.priority]}`}>
        {t.priorityLabel[todo.priority]}
      </span>
      <span className={s.todoDate}>{todo.date}</span>
      <button
        className={s.deleteBtn}
        onClick={() => onDelete(todo.id)}
        title="删除"
      >
        ×
      </button>
    </div>
  );
}
