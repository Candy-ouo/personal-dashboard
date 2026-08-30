import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import WidgetCard from '../components/WidgetCard';

const DEFAULT_TIME = 25 * 60;

function PomodoroWidget() {
  // 剩余多少秒
  const [timeLeft, setTimeLeft] = useState(DEFAULT_TIME);
  // 是否正在倒计时
  const [isRunning, setIsRunning] = useState(false);
  // 需要保存数据(当前定时器ID) 不需要触发渲染
  const timerRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prevTime) => {
          if (prevTime <= 1) {
            setIsRunning(false);
            return 0;
          }

          return prevTime - 1;
        });
      }, 1000);
    }

    return () => {
      clearInterval(timerRef.current);
    };
  }, [isRunning]);

  function handleStartPause() {
    setIsRunning((prev) => !prev);
  }

  function handleReset() {
    setIsRunning(false);
    setTimeLeft(DEFAULT_TIME);
  }

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return (
    <WidgetCard title={'专注计时'} className="flex flex-col">
      <div className="flex flex-1 flex-col items-center justify-center py-3">
        <div className="text-5xl font-bold tracking-tight text-slate-800 dark:text-slate-100">
          {formattedTime}
        </div>

        <p className="mt-2 text-sm text-slate-400">
          {isRunning ? '保持专注，你做得很好。' : '准备好开始专注了吗？'}
        </p>

        <div className="mt-6 flex gap-3">
          <button
            onClick={handleStartPause}
            disabled={timeLeft === 0}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isRunning ? (
              <>
                <Pause size={16} />
              </>
            ) : (
              <>
                <Play size={16} />
                {timeLeft === DEFAULT_TIME ? '开始' : '继续'}
              </>
            )}
          </button>

          <button
            onClick={handleReset}
            className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <RotateCcw size={16} />
            重置
          </button>
        </div>
      </div>
    </WidgetCard>
  );
}

export default PomodoroWidget;
