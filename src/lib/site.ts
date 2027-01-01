export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** 本教程站仓库（GitHub） */
export const REPO_URL = 'https://github.com/uniqueann/how-to-use-pstack';

/** pstack 源仓库（独立镜像） */
export const SOURCE_REPO_URL = 'https://github.com/backnotprop/pstack';
export const SOURCE_TREE_URL = `${SOURCE_REPO_URL}/blob/main`;
export const SOURCE_RAW_URL = `${SOURCE_REPO_URL}/raw/main`;

/** 本站同步的 pstack 源仓库提交 */
export const SOURCE_COMMIT = 'b5c32a3';
export const SOURCE_DATE = '2026-12-31';

/** 上游原始仓库（Cursor 插件仓） */
export const UPSTREAM_URL = 'https://github.com/cursor/plugins/tree/main/pstack';

export const SITE_URL = 'https://how-to-use-pstack.pages.dev';
export const LAST_UPDATED = '2027-01-01';
export const LICENSE_URL = 'https://opensource.org/licenses/MIT';

export const INSTALL_COMMAND = 'npx skills add backnotprop/pstack';

export const SITE_NAME = {
  zh: 'pstack 实战指南',
  en: 'pstack Field Guide',
} as const;

/**
 * 给站内路径拼上部署 basePath（默认空，部署在根路径）。
 */
export function withBasePath(path: string): string {
  if (/^(https?:)?\/\//.test(path)) {
    return path;
  }

  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (!BASE_PATH) {
    return normalized;
  }

  if (normalized === BASE_PATH || normalized.startsWith(`${BASE_PATH}/`)) {
    return normalized;
  }

  return `${BASE_PATH}${normalized === '/' ? '/' : normalized}`;
}

export function sourceSkillUrl(skillId: string): string {
  return `${SOURCE_TREE_URL}/skills/${skillId}/SKILL.md`;
}

export function sourcePlaybookUrl(file: string): string {
  return `${SOURCE_TREE_URL}/skills/poteto-mode/playbooks/${file}`;
}
