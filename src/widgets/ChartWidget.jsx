import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';

import WidgetCard from '../components/WidgetCard';
import { useStore } from '../store/useStore';
import { getWeeklyProgress } from '../utils/dateFormat';

function ChartWidget() {
  const tasks = useStore((state) => state.tasks);
  const theme = useStore((state) => state.theme);

  const isDark = theme === 'dark';

  const chartData = getWeeklyProgress(tasks);

  const tickColor = isDark ? '#94a3b8' : '#64748b';
  const tooltipStyle = {
    backgroundColor: isDark ? '#0f172a' : '#ffffff',
    borderColor: isDark ? '#1e293b' : '#e2e8f0',
    color: isDark ? '#f1f5f9' : '#0f172a',
    borderRadius: 12,
    fontSize: 13,
  };
  const cursorFill = isDark ? '#1e293b' : '#f1f5f9';

  return (
    <WidgetCard title="本周进度" className="md:col-span-2 xl:col-span-3">
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: tickColor, fontSize: 12 }}
            />

            <YAxis
              allowDecimals={false}
              axisLine={false}
              tickLine={false}
              tick={{ fill: tickColor, fontSize: 12 }}
            />

            <Tooltip contentStyle={tooltipStyle} cursor={{ fill: cursorFill }} />

            <Bar dataKey="completed" fill="#2563eb" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </WidgetCard>
  );
}

export default ChartWidget;
