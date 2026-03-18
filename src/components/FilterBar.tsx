import type { Todo, Filter } from '../types';
import { useLang } from '../context/LangContext';
import s from '../styles/App.module.css';

interface Props {
  filter: Filter;
  onFilter: (f: Filter) => void;
  todos: Todo[];
}

export function FilterBar({ filter, onFilter, todos }: Props) {
  const { t } = useLang();
  const total = todos.length;
  const doneCount = todos.filter(todo => todo.done).length;

  const btn = (f: Filter, label: string) => (
    <button
      className={`${s.filterBtn} ${filter === f ? s.filterBtnActive : ''}`}
      onClick={() => onFilter(f)}
    >
      {label}
    </button>
  );

  return (
    <div className={s.filters}>
      {btn('all', t.all)}
      {btn('active', t.active)}
      {btn('done', t.done)}
      <span className={s.stats}>{t.stats(doneCount, total)}</span>
    </div>
  );
}
