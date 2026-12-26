export type Tone = 'blue' | 'green' | 'purple' | 'yellow' | 'coral' | 'pink' | 'ink';

/** 彩色标签：浅色底 + 高对比文字，深浅主题都保证可读 */
export const TONE_TAG: Record<Tone, string> = {
  blue: 'border-[#2A58C0]/25 bg-[#2A58C0]/10 text-[#21479E] dark:border-[#7A9BF5]/35 dark:bg-[#7A9BF5]/15 dark:text-[#B4C8FC]',
  green:
    'border-[#1F7A58]/25 bg-[#1F7A58]/10 text-[#155C41] dark:border-[#5BC495]/35 dark:bg-[#5BC495]/15 dark:text-[#93DDBB]',
  purple:
    'border-[#5E43C7]/25 bg-[#5E43C7]/10 text-[#4A32AB] dark:border-[#A58FF5]/35 dark:bg-[#A58FF5]/15 dark:text-[#C9BCFC]',
  yellow:
    'border-[#A8720F]/30 bg-[#F4B63F]/20 text-[#7A5207] dark:border-[#F6C862]/35 dark:bg-[#F6C862]/15 dark:text-[#F9D98A]',
  coral:
    'border-[#C24B33]/25 bg-[#EC6A52]/15 text-[#A33924] dark:border-[#FF9782]/35 dark:bg-[#FF9782]/15 dark:text-[#FFB7A7]',
  pink: 'border-[#C24E8A]/25 bg-[#EC6FA7]/15 text-[#A03369] dark:border-[#F591BF]/35 dark:bg-[#F591BF]/15 dark:text-[#F9B6D4]',
  ink: 'border-fd-border bg-fd-muted/80 text-fd-foreground',
};

/** 整块色场：落地页分类大卡、封面块 */
export const TONE_SOLID: Record<Tone, string> = {
  blue: 'bg-[#2A58C0] text-white',
  green: 'bg-[#1F7A58] text-white',
  purple: 'bg-[#5E43C7] text-white',
  yellow: 'bg-[#F4B63F] text-[#1B1B1B]',
  coral: 'bg-[#EC6A52] text-[#1B1B1B]',
  pink: 'bg-[#EC6FA7] text-[#1B1B1B]',
  ink: 'bg-[#1B1B1B] text-[#F8F6F2]',
};

/** 柔和的浅色底：用于穿插分段与卡片 */
export const TONE_WASH: Record<Tone, string> = {
  blue: 'bg-[#2A58C0]/[0.07] dark:bg-[#7A9BF5]/[0.09]',
  green: 'bg-[#35A374]/[0.10] dark:bg-[#5BC495]/[0.10]',
  purple: 'bg-[#7C5CE0]/[0.09] dark:bg-[#A58FF5]/[0.11]',
  yellow: 'bg-[#F4B63F]/[0.18] dark:bg-[#F6C862]/[0.10]',
  coral: 'bg-[#EC6A52]/[0.11] dark:bg-[#FF9782]/[0.10]',
  pink: 'bg-[#EC6FA7]/[0.12] dark:bg-[#F591BF]/[0.10]',
  ink: 'bg-fd-muted/60',
};

/** 纯色小圆点 / 色条 */
export const TONE_DOT: Record<Tone, string> = {
  blue: 'bg-[#2A58C0] dark:bg-[#7A9BF5]',
  green: 'bg-[#35A374] dark:bg-[#5BC495]',
  purple: 'bg-[#7C5CE0] dark:bg-[#A58FF5]',
  yellow: 'bg-[#F4B63F] dark:bg-[#F6C862]',
  coral: 'bg-[#EC6A52] dark:bg-[#FF9782]',
  pink: 'bg-[#EC6FA7] dark:bg-[#F591BF]',
  ink: 'bg-[#1B1B1B] dark:bg-[#F8F6F2]',
};
