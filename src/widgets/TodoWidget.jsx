import { CheckSquare, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import WidgetCard from '../components/WidgetCard';
import { useStore } from '../store/useStore';

function TodoWidget() {
  const tasks = useStore((state) => state.tasks);
  const toggleTask = useStore((state) => state.toggleTask);

  const recentTasks = tasks.filter((task) => !task.completed).slice(0, 5);

  return (
    <WidgetCard title="今日任务" className="md:col-span-2 xl:col-span-2">
      <div className="space-y-3">
        {recentTasks.length === 0 ? (
          <EmptyState hasTasks={tasks.length > 0} />
        ) : (
          recentTasks.map((task) => (
            <TaskPreview
              key={task.id}
              task={task}
              onToggle={() => toggleTask(task.id)}
            />
          ))
        )}
      </div>
      <Link
        to={'/tasks'}
        className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
      >
        <Plus size={16} />
        管理任务
      </Link>
    </WidgetCard>
  );
}

function TaskPreview({ task, onToggle }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 dark:bg-slate-800">
      <button
        onClick={onToggle}
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
          task.completed
            ? 'border-blue-600 bg-blue-600 text-white'
            : 'border-slate-300 hover:border-blue-500 dark:border-slate-600'
        }`}
        aria-label={
          task.completed ? '标记为未完成' : '标记为已完成'
        }
      >
        {task.completed && <CheckSquare size={14} />}
      </button>
      <span
        className={`truncate text-sm ${
          task.completed
            ? 'text-slate-400 line-through dark:text-slate-500'
            : 'text-slate-700 dark:text-slate-300'
        }`}
      >
        {task.title}
      </span>
    </div>
  );
}

function EmptyState({ hasTasks }) {
  return (
    <div className="py-6 text-center">
      <CheckSquare
        size={32}
        className="mx-auto mb-3 text-slate-300 dark:text-slate-600"
      />
      <p className="text-sm font-medium text-slate-500">
        {hasTasks ? '所有任务已完成！' : '还没有任务'}
      </p>
      <p className="mt-1 text-xs text-slate-400">
        {hasTasks
          ? '干得漂亮，全部完成了。'
          : '创建你的第一个任务开始吧。'}
      </p>
    </div>
  );
}

export default TodoWidget;
