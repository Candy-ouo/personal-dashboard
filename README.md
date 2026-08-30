# 个人仪表盘 (Personal Dashboard)

基于 **React 19 + Vite + Tailwind CSS 4** 构建的个人效率仪表盘，集任务管理、番茄钟专注、实时天气、快捷便签和每周进度图表于一体，支持深色 / 浅色主题与移动端自适应。

## 功能特性

- ✅ **任务管理**：新增 / 编辑 / 删除任务，支持优先级与截止日期，按状态（全部 / 进行中 / 已完成）筛选，本地持久化存储
- ⏱️ **番茄钟**：25 分钟专注倒计时，支持开始 / 暂停 / 重置
- 🌤️ **实时天气**：基于 [Open-Meteo](https://open-meteo.com/) 免费 API，支持城市切换与体感温度
- 📝 **快捷便签**：输入即自动保存（500ms 防抖），无需手动操作
- 📊 **每周进度图表**：基于 Recharts 展示近 7 天已完成任务数量
- 🌙 **深色 / 浅色主题**：设置页选择，导航栏可一键快捷切换
- 📱 **响应式设计**：桌面固定侧边栏，移动端顶部导航 + 抽屉菜单
- 💾 **本地持久化**：基于 Zustand persist 中间件，刷新页面数据不丢失

## 技术栈

| 类别 | 技术 |
| --- | --- |
| 核心框架 | React 19、Vite 8 |
| 样式 | Tailwind CSS 4 |
| 状态管理 | Zustand 5（persist 中间件） |
| 路由 | React Router 7 |
| 图表 | Recharts 3 |
| 图标 | lucide-react |
| 动画 | Framer Motion |
| 数据 | Open-Meteo 天气 API |

## 快速开始

环境要求：Node.js ≥ 20

```bash
# 安装依赖
npm install

# 启动开发服务器（默认 http://localhost:5173）
npm run dev

# 生产构建
npm run build

# 本地预览构建产物
npm run preview
```

## 项目结构

```
src/
├── components/     # 通用组件（侧边栏、布局、任务表单、主题切换等）
├── hooks/          # 自定义 Hook（useWeather 等）
├── pages/          # 页面（仪表盘、任务、设置、关于）
├── store/          # Zustand 状态管理
├── utils/          # 工具函数（日期格式化、天气数据映射）
└── widgets/        # 仪表盘小组件（时钟、天气、待办、番茄钟、图表、便签）
```

## 在线演示

🔗 [personal-dashboard-lilac-xi.vercel.app](https://personal-dashboard-lilac-xi.vercel.app/)
