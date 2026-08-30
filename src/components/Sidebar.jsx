import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, Settings, Info, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const navItems = [
  {
    name: '仪表盘',
    path: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    name: '任务',
    path: '/tasks',
    icon: CheckSquare,
  },
  {
    name: '设置',
    path: '/settings',
    icon: Settings,
  },
  {
    name: '关于',
    path: '/about',
    icon: Info,
  },
];

function Sidebar({ open = false, onClose }) {
  return (
    <>
      {/* 移动端遮罩 */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* 侧边栏 */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-slate-200 bg-white p-4 transition-transform duration-200 dark:bg-slate-900 ${
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Logo */}
        <div className="mb-10 flex items-center justify-between px-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white">
              P
            </div>

            <div>
              <h1 className="font-semibold text-slate-900 dark:text-slate-100">个人</h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">仪表盘</p>
            </div>
          </div>

          {/* 移动端关闭按钮 */}
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
            aria-label="关闭菜单"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex flex-1 flex-col gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400'
                      : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-100'
                  }`
                }
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
          <div className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
            <div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                个人仪表盘
              </p>

              <p className="mt-1 text-xs text-slate-400">
                更好地安排你的一天
              </p>
            </div>

            <ThemeToggle />
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
