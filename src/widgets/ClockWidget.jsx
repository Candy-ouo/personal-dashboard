import { useEffect, useState } from 'react';
import { Clock3 } from 'lucide-react';
import WidgetCard from '../components/WidgetCard';

function ClockWidget() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  const time = now.toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const date = now.toLocaleDateString('zh-CN', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  return (
    <WidgetCard title={'当前时间'} className="xl:col-span-1">
      <div className="flex flex-col items-center justify-center py-8">
        <Clock3 size={28} className="mb-4 text-blue-600" />
        <p className="text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          {time}
        </p>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          {date}
        </p>
      </div>
    </WidgetCard>
  );
}

export default ClockWidget;
