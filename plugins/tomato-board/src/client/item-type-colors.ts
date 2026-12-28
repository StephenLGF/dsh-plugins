const TYPE_TONES: Record<string, string> = {
  Story: '#0e94a8',
  EnablerStory: '#007aff',
  Task: '#5856d6',
  跟踪任务: '#c63b84',
  Bug: '#ff3b30',
  缺陷: '#ff3b30',
  测试缺陷: '#ff9500',
  Epic: '#af52de',
  Feature: '#34c759',
}

export function typeTone(type: string): string {
  if (TYPE_TONES[type]) return TYPE_TONES[type]
  const palette = ['#0e94a8', '#007aff', '#5856d6', '#ff3b30', '#ff9500', '#34c759', '#c63b84', '#af52de']
  return palette[[...type].reduce((hash, char) => hash + char.charCodeAt(0), 0) % palette.length]!
}
