export const getCurrentTimeTool = {
  type: 'function',
  function: {
    name: 'get_current_time',
    description: '取得目前的日期與時間。',
    parameters: {
      type: 'object',
      properties: {
        timezone: {
          type: 'string',
          description: '時區名稱，預設為 Asia/Taipei。',
        },
      },
    },
  },
};

export async function getCurrentTime({ timezone = 'Asia/Taipei' } = {}) {
  const now = new Date();

  const formatter = new Intl.DateTimeFormat('zh-TW', {
    timeZone: timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  return {
    timezone,
    datetime: formatter.format(now),
    iso: now.toISOString(),
  };
}
