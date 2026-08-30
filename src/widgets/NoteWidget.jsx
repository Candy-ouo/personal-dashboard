import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';

import WidgetCard from '../components/WidgetCard';
import { useStore } from '../store/useStore';

function NoteWidget() {
  const note = useStore((state) => state.note);
  const setNote = useStore((state) => state.setNote);

  const [value, setValue] = useState(note);
  const [saved, setSaved] = useState(true);

  useEffect(() => {
    setValue(note);
  }, [note]);

  useEffect(() => {
    if (value === note) {
      return;
    }

    setSaved(false);

    const timer = setTimeout(() => {
      setNote(value);
      setSaved(true);
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [value, note, setNote]);

  return (
    <WidgetCard title="快捷便签" className="md:col-span-2 xl:col-span-1">
      <div className="flex h-full flex-col">
        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="写点什么..."
          className="min-h-32 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-800 dark:focus:ring-blue-500/20"
        />

        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-slate-400">
            {value.length} 字
          </span>

          <span className="flex items-center gap-1.5 text-xs text-slate-400">
            {saved ? (
              <>
                <Check size={14} />
                已保存
              </>
            ) : (
              '保存中...'
            )}
          </span>
        </div>
      </div>
    </WidgetCard>
  );
}

export default NoteWidget;
