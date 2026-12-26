export interface PstackLogoProps {
  className?: string;
}

/**
 * pstack 标志：深色圆角底座上叠放四块彩色技能条——「一摞技能」的字面意思。
 */
export function PstackLogo({ className = 'size-7' }: PstackLogoProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1.75"
        y="1.75"
        width="28.5"
        height="28.5"
        rx="8.5"
        fill="#1B1B1B"
        className="stroke-black/10 dark:stroke-white/25"
        strokeWidth="1"
      />
      <rect x="8" y="8" width="12.5" height="4" rx="2" fill="#F4B63F" />
      <rect x="8" y="14" width="16" height="4" rx="2" fill="#EC6A52" />
      <rect x="8" y="20" width="9.5" height="4" rx="2" fill="#7C5CE0" />
      <circle cx="23" cy="22" r="2" fill="#35A374" />
    </svg>
  );
}

export interface PstackWordmarkProps {
  className?: string;
  markClassName?: string;
}

export function PstackWordmark({
  className = '',
  markClassName = 'size-7',
}: PstackWordmarkProps) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <PstackLogo className={markClassName} />
      <span className="ps-title text-[17px] font-extrabold tracking-tight text-fd-foreground">
        pstack
      </span>
    </span>
  );
}
