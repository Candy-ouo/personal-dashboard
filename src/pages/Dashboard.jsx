import ClockWidget from '../widgets/ClockWidget';
import WeatherWidget from '../widgets/WeatherWidget';
import TodoWidget from '../widgets/TodoWidget';
import PomodoroWidget from '../widgets/PomodoroWidget';
import ChartWidget from '../widgets/ChartWidget';
import NoteWidget from '../widgets/NoteWidget';

function Dashboard() {
  return (
    <div className="p-8">
      {/* Page Header */}
      <header className="mb-8">
        <p className="mb-2 text-sm font-medium text-blue-600">
          个人工作台
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          早上好
        </h1>
        <p className="mt-2 text-slate-500 dark:text-slate-400">
          看看今天有什么安排。
        </p>
      </header>
      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {/* Clock */}
        <ClockWidget />

        {/* Weather */}
        <WeatherWidget />

        {/* Todo */}
        <TodoWidget />

        {/* Pomodoro */}
        <PomodoroWidget />

        {/* Chart */}
        <ChartWidget />

        {/* Note */}
        <NoteWidget />
      </div>
    </div>
  );
}

export default Dashboard;
