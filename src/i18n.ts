export type Lang = 'zh' | 'en';

export interface Translations {
  title: string;
  placeholder: string;
  add: string;
  all: string;
  active: string;
  done: string;
  clearDone: string;
  empty: string;
  stats: (done: number, total: number) => string;
  priorityLabel: Record<'high' | 'medium' | 'low', string>;
}

export const translations: Record<Lang, Translations> = {
  zh: {
    title: '待办事项',
    placeholder: '添加新任务...',
    add: '添加',
    all: '全部',
    active: '未完成',
    done: '已完成',
    clearDone: '清除已完成',
    empty: '暂无任务',
    stats: (done, total) => `${done}/${total} 已完成`,
    priorityLabel: { high: '紧急', medium: '普通', low: '低优' },
  },
  en: {
    title: 'Todo List',
    placeholder: 'Add new task...',
    add: 'Add',
    all: 'All',
    active: 'Active',
    done: 'Done',
    clearDone: 'Clear Completed',
    empty: 'No tasks yet',
    stats: (done, total) => `${done}/${total} done`,
    priorityLabel: { high: 'Urgent', medium: 'Normal', low: 'Low' },
  },
};
