import { Check, Pencil, Trash2 } from 'lucide-react';
import { useStore } from '../store/useStore';

const priorityLabels = {
  high: '高',
  medium: '中',
  low: '低',
};

function TaskItem({ task, onEdit }) {
  const toggleTask = useStore((state) => state.toggleTask);
  const deleteTask = useStore((state) => state.deleteTask);

  const priorityStyles = {
    high: 'bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400',
    medium: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400',
    low: 'bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400',
  };

  function handleDelete() {
    const confirmed = window.confirm(`确定要删除「${task.title}」吗？`);

    if (confirmed) {
      deleteTask(task.id);
    }
  }

  return (
    <div
      className={`flex items-center justify-between rounded-2xl border p-5 transition ${
        task.completed
          ? 'border-slate-100 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/50'
          : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
      }`}
    >
      {/* Left */}
      <div className="flex min-w-0 items-center gap-4">
        {/* Complete Button */}
        <button
          onClick={() => toggleTask(task.id)}
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition ${
            task.completed
              ? 'border-blue-600 bg-blue-600 text-white'
              : 'border-slate-300 hover:border-blue-500 dark:border-slate-600'
          }`}
          aria-label={
            task.completed ? '标记为未完成' : '标记为已完成'
          }
        >
          {task.completed && <Check size={14} />}
        </button>

        {/* Task Content */}
        <div className="min-w-0">
          <p
            className={`truncate font-medium ${
              task.completed
                ? 'text-slate-400 line-through dark:text-slate-500'
                : 'text-slate-800 dark:text-slate-100'
            }`}
          >
            {task.title}
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
            <span
              className={`rounded-full px-2.5 py-1 font-medium ${
                priorityStyles[task.priority]
              }`}
            >
              {priorityLabels[task.priority] ?? task.priority}
            </span>

            {task.dueDate && (
              <span className="text-slate-400 dark:text-slate-500">截止 {task.dueDate}</span>
            )}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="ml-4 flex items-center gap-1">
        {/* Edit */}
        <button
          onClick={() => onEdit(task)}
          className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-500/10 dark:hover:text-blue-400"
          aria-label="编辑任务"
        >
          <Pencil size={18} />
        </button>

        {/* Delete */}
        <button
          onClick={handleDelete}
          className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-500/10 dark:hover:text-red-400"
          aria-label="删除任务"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
