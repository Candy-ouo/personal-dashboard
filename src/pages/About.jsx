import {
  GitBranch,
  LayoutDashboard,
  Code2,
  Database,
  Smartphone,
  ExternalLink,
} from 'lucide-react';

const techStack = [
  'React 18',
  'Vite',
  'Tailwind CSS',
  'Zustand',
  'React Router',
  'Recharts',
  'Lucide React',
];

const highlights = [
  {
    icon: LayoutDashboard,
    title: '模块化仪表盘',
    description: '基于组件构建仪表盘，包含多个独立的小组件。',
  },
  {
    icon: Database,
    title: '本地持久化',
    description: '使用 Zustand persist 中间件，页面刷新后用户数据不丢失。',
  },
  {
    icon: Code2,
    title: '可复用 Hooks',
    description: '将天气请求等逻辑封装为可复用的自定义 Hook。',
  },
  {
    icon: Smartphone,
    title: '响应式设计',
    description: '针对桌面端、平板和移动端优化布局。',
  },
];

function About() {
  return (
    <div className="p-8">
      {/* Page Header */}
      <header className="mb-8">
        <p className="mb-2 text-sm font-medium text-blue-600">关于</p>

        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          个人仪表盘
        </h1>

        <p className="mt-2 text-slate-500 dark:text-slate-400">
          一个基于 React
          的现代化个人效率仪表盘，管理任务、追踪效率、查看天气、快速记笔记、保持专注。
        </p>
      </header>

      {/* Highlights */}
      <section className="mb-6">
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            项目亮点
          </h2>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            一些关键功能和技术实现。
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                  <Icon size={20} />
                </div>

                <h3 className="mt-4 font-semibold text-slate-800 dark:text-slate-100">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Tech Stack */}
      <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
          技术栈
        </h2>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          构建本项目所使用的技术。
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* GitHub */}
      <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900 dark:text-white">
              <GitBranch size={20} />
              源代码
            </h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              在 GitHub 上查看源代码和项目详情。
            </p>
          </div>

          <a
            href="https://github.com/YOUR_USERNAME/YOUR_REPOSITORY"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
          >
            <GitBranch size={17} />
            在 GitHub 上查看
            <ExternalLink size={15} />
          </a>
        </div>
      </section>
    </div>
  );
}

export default About;
