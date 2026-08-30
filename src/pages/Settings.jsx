import { useState } from 'react';
import { Check, MapPin, Moon, Sun } from 'lucide-react';

import { useStore } from '../store/useStore';

function Settings() {
  const theme = useStore((state) => state.theme);
  const setTheme = useStore((state) => state.setTheme);

  const city = useStore((state) => state.city);
  const setCity = useStore((state) => state.setCity);

  const [cityInput, setCityInput] = useState(city);
  const [saved, setSaved] = useState(false);

  function handleSaveCity() {
    const value = cityInput.trim();

    if (!value) {
      return;
    }

    setCity(value);

    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2000);
  }

  return (
    <div className="p-8">
      {/* Page Header */}
      <header className="mb-8">
        <p className="mb-2 text-sm font-medium text-blue-600">设置</p>

        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          自定义你的个人仪表盘
        </h1>

        <p className="mt-2 text-slate-500 dark:text-slate-400">
          选择主题和天气城市，打造属于你的仪表盘。
        </p>
      </header>

      <div className="space-y-6">
        {/* Theme */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-slate-800 dark:text-slate-100">
                外观
              </h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                选择你喜欢的仪表盘主题。
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <button
              onClick={() => setTheme('light')}
              className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${
                theme === 'light'
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-500/10'
                  : 'border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800'
              }`}
            >
              <Sun size={20} className="text-orange-400" />

              <div>
                <p className="font-medium text-slate-700 dark:text-slate-200">
                  浅色
                </p>

                <p className="text-xs text-slate-400">明亮清爽</p>
              </div>
            </button>

            <button
              onClick={() => setTheme('dark')}
              className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${
                theme === 'dark'
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-500/10'
                  : 'border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800'
              }`}
            >
              <Moon size={20} className="text-slate-500 dark:text-slate-300" />

              <div>
                <p className="font-medium text-slate-700 dark:text-slate-200">
                  深色
                </p>

                <p className="text-xs text-slate-400">护眼舒适</p>
              </div>
            </button>
          </div>
        </section>

        {/* Weather City */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
              <MapPin size={20} />
            </div>

            <div>
              <h2 className="font-semibold text-slate-800 dark:text-slate-100">
                天气位置
              </h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                选择用于获取天气信息的城市。
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <input
              value={cityInput}
              onChange={(e) => {
                setCityInput(e.target.value);
                setSaved(false);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSaveCity();
                }
              }}
              placeholder="输入城市，例如：Beijing"
              className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:ring-blue-500/20"
            />

            <button
              onClick={handleSaveCity}
              className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              保存城市
            </button>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <p className="text-xs text-slate-400">当前城市：{city}</p>

            {saved && (
              <span className="flex items-center gap-1 text-xs text-emerald-600">
                <Check size={14} />
                已保存
              </span>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Settings;
