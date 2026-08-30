export function getLocalDateString(date = new Date()) {
  const year = date.getFullYear();

  const month = String(date.getMonth() + 1).padStart(2, '0');

  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

export function getWeeklyProgress(tasks) {
  const days = [];

  // 生成最近7天
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    days.push({
      date: getLocalDateString(date),
      count: 0,
    });
  }

  // 统计每天完成的任务量
  tasks.forEach((task) => {
    if (!task.completedAt) {
      return;
    }

    const completedDate = getLocalDateString(new Date(task.completedAt));

    const targetDay = days.find((day) => day.date === completedDate);

    if (targetDay) {
      targetDay.count += 1;
    }
  });

  // 格式化为图表需要的数据
  return days.map((day) => ({
    day: new Date(`${day.date}T00:00:00`).toLocaleDateString('zh-CN', {
      weekday: 'short',
    }),
    completed: day.count,
  }));
}
