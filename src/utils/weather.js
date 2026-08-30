export function getWeatherInfo(code) {
  const weatherMap = {
    0: {
      label: '晴',
      icon: '☀️',
    },

    1: {
      label: '大部晴朗',
      icon: '🌤️',
    },

    2: {
      label: '局部多云',
      icon: '⛅',
    },

    3: {
      label: '多云',
      icon: '☁️',
    },

    45: {
      label: '有雾',
      icon: '🌫️',
    },

    48: {
      label: '有雾',
      icon: '🌫️',
    },

    51: {
      label: '微雨',
      icon: '🌦️',
    },

    53: {
      label: '毛毛雨',
      icon: '🌦️',
    },

    55: {
      label: '强毛毛雨',
      icon: '🌧️',
    },

    61: {
      label: '小雨',
      icon: '🌦️',
    },

    63: {
      label: '中雨',
      icon: '🌧️',
    },

    65: {
      label: '大雨',
      icon: '🌧️',
    },

    71: {
      label: '小雪',
      icon: '🌨️',
    },

    73: {
      label: '中雪',
      icon: '🌨️',
    },

    75: {
      label: '大雪',
      icon: '❄️',
    },

    80: {
      label: '阵雨',
      icon: '🌦️',
    },

    81: {
      label: '阵雨',
      icon: '🌧️',
    },

    82: {
      label: '强阵雨',
      icon: '⛈️',
    },

    95: {
      label: '雷阵雨',
      icon: '⛈️',
    },
  };

  return (
    weatherMap[code] || {
      label: '未知',
      icon: '🌤️',
    }
  );
}
