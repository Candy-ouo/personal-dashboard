import { useState } from 'react';
import { Plus, ListTodo, CheckCircle2, CircleAlert } from 'lucide-react';
import TaskItem from '../components/TaskItem';
import { useStore } from '../store/useStore';
import AddTaskForm from '../components/AddTaskForm';
import { getLocalDateString } from '../utils/dateFormat';
import EditTaskForm from '../components/EditTaskForm';

function Tasks() {
  const tasks = useStore((state) => state.tasks);

  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState('all');
  const [editingTask, setEditingTask] = useState(null);

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter((task) => task.completed).length;

  const overdueTasks = tasks.filter((task) => {
    if (task.completed || !task.dueDate) {
      return false;
    }

    const today = getLocalDateString();

    return task.dueDate < today;
  }).length;

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') {
      return !task.completed;
    }

    if (filter === 'completed') {
      return task.completed;
    }

    return true;
  });

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8 flex items-start justify-between">
        <div>
          <p className="mb-2 text-sm font-medium text-blue-600">
            任务管理
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            整理你的工作
          </h1>

          <p className="mt-2 text-slate-500 dark:text-slate-400">
            管理和整理你的日常任务。
          </p>
        </div>

        <button
          onClick={() => setShowForm((prev) => !prev)}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          <Plus size={18} />
          添加任务
        </button>
      </div>

      {/* Add Task Form */}
      {showForm && (
        <div className="mb-8">
          <AddTaskForm onClose={() => setShowForm(false)} />
        </div>
      )}

      {/* Stats */}
      <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        <StatCard
          title="总任务"
          value={totalTasks}
          icon={<ListTodo size={22} />}
        />

        <StatCard
          title="已完成"
          value={completedTasks}
          icon={<CheckCircle2 size={22} />}
        />

        <StatCard
          title="已逾期"
          value={overdueTasks}
          icon={<CircleAlert size={22} />}
        />
      </div>

      {/* Filters */}
      <div className="mb-5 flex items-center gap-2">
        <FilterButton
          active={filter === 'all'}
          onClick={() => setFilter('all')}
        >
          全部
        </FilterButton>

        <FilterButton
          active={filter === 'active'}
          onClick={() => setFilter('active')}
        >
          进行中
        </FilterButton>

        <FilterButton
          active={filter === 'completed'}
          onClick={() => setFilter('completed')}
        >
          已完成
        </FilterButton>
      </div>

      {/* Task List */}
      <div className="space-y-3">
        {filteredTasks.length === 0 ? (
          <EmptyState />
        ) : (
          filteredTasks.map((task) => {
            return task.id === editingTask?.id ? (
              <EditTaskForm
                key={task.id}
                task={task}
                onClose={() => setEditingTask(null)}
              />
            ) : (
              <TaskItem key={task.id} task={task} onEdit={setEditingTask} />
            );
          })
        )}
      </div>
    </div>
  );
}

function StatCard({ title, value, icon }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex items-center justify-between text-slate-400 dark:text-slate-400">
        <span className="text-sm font-medium">{title}</span>

        {icon}
      </div>

      <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">{value}</p>
    </div>
  );
}

function FilterButton({ active, children, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
        active
          ? 'bg-blue-600 text-white'
          : 'bg-white text-slate-500 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800'
      }`}
    >
      {children}
    </button>
  );
}

function EmptyState() {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900">
      <ListTodo size={36} className="mx-auto mb-4 text-slate-300 dark:text-slate-600" />

      <h2 className="font-semibold text-slate-700 dark:text-slate-300">还没有任务</h2>

      <p className="mt-2 text-sm text-slate-400 dark:text-slate-500">
        创建你的第一个任务开始吧。
      </p>
    </div>
  );
}

export default Tasks;
