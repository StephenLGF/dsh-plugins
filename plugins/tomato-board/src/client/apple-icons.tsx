/** Crisp SF-Symbol-inspired inline SVG icons (zero external dependencies). */
interface IconProps {
  size?: number
  className?: string
}

const strokeProps = (size: number, className?: string) => ({
  width: size,
  height: size,
  viewBox: '0 0 20 20',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.55,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className,
  'aria-hidden': true as const,
  focusable: false as const,
})

export function IconKanban({ size = 16, className }: IconProps) {
  return (
    <svg {...strokeProps(size, className)}>
      <rect x="2.75" y="3.25" width="4.25" height="13.5" rx="1.25" />
      <rect x="7.9" y="3.25" width="4.2" height="9.25" rx="1.25" />
      <rect x="13" y="3.25" width="4.25" height="11.5" rx="1.25" />
    </svg>
  )
}

export function IconCalendar({ size = 16, className }: IconProps) {
  return (
    <svg {...strokeProps(size, className)}>
      <rect x="2.75" y="4.25" width="14.5" height="13" rx="2.25" />
      <path d="M2.75 8.25h14.5M6.75 2.75v2.75M13.25 2.75v2.75" />
      <circle cx="7" cy="11.8" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="10" cy="11.8" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="13" cy="11.8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function IconGitPullRequest({ size = 16, className }: IconProps) {
  return (
    <svg {...strokeProps(size, className)}>
      <circle cx="5.25" cy="5.25" r="2" />
      <circle cx="5.25" cy="14.75" r="2" />
      <circle cx="14.75" cy="14.75" r="2" />
      <path d="M5.25 7.25v5.5M14.75 12.75V8.25a3 3 0 0 0-3-3h-2.5" />
      <path d="m11.25 3.25-2 2 2 2" />
    </svg>
  )
}

export function IconUsers({ size = 16, className }: IconProps) {
  return (
    <svg {...strokeProps(size, className)}>
      <circle cx="7.75" cy="7.25" r="2.75" />
      <path d="M3 16c0-2.6 2.1-4.5 4.75-4.5S12.5 13.4 12.5 16" />
      <circle cx="13.75" cy="8.1" r="2.1" />
      <path d="M13.25 11.9c2.1.25 3.75 1.85 3.75 4.1" />
    </svg>
  )
}

export function IconSearch({ size = 15, className }: IconProps) {
  return (
    <svg {...strokeProps(size, className)}>
      <circle cx="9" cy="9" r="5.5" />
      <path d="m13.2 13.2 3.3 3.3" />
    </svg>
  )
}

export function IconSliders({ size = 15, className }: IconProps) {
  return (
    <svg {...strokeProps(size, className)}>
      <path d="M3 6h8.5M14.5 6H17M3 10h2.5M8.5 10H17M3 14h10.5M16.5 14H17" />
      <circle cx="13" cy="6" r="1.5" />
      <circle cx="7" cy="10" r="1.5" />
      <circle cx="15" cy="14" r="1.5" />
    </svg>
  )
}

export function IconEyeOff({ size = 14, className }: IconProps) {
  return (
    <svg {...strokeProps(size, className)}>
      <path d="M3.2 3.2 16.8 16.8" />
      <path d="M8.6 8.6a2 2 0 0 0 2.8 2.8" />
      <path d="M6.2 6.4C4.5 7.4 3.2 8.9 2.5 10c1.4 2.4 4.2 4.5 7.5 4.5 1.1 0 2.1-.2 3-.6" />
      <path d="M9.6 5.5c.1 0 .3 0 .4 0 3.3 0 6.1 2.1 7.5 4.5-.5.9-1.2 1.8-2.1 2.5" />
    </svg>
  )
}

export function IconEye({ size = 14, className }: IconProps) {
  return (
    <svg {...strokeProps(size, className)}>
      <path d="M2.5 10c1.4-2.5 4.2-4.5 7.5-4.5s6.1 2 7.5 4.5c-1.4 2.5-4.2 4.5-7.5 4.5S3.9 12.5 2.5 10Z" />
      <circle cx="10" cy="10" r="2.25" />
    </svg>
  )
}

export function IconChevronLeft({ size = 15, className }: IconProps) {
  return (
    <svg {...strokeProps(size, className)}>
      <path d="m12.25 4.75-5.25 5.25 5.25 5.25" />
    </svg>
  )
}

export function IconChevronRight({ size = 15, className }: IconProps) {
  return (
    <svg {...strokeProps(size, className)}>
      <path d="m7.75 4.75 5.25 5.25-5.25 5.25" />
    </svg>
  )
}

export function IconEdit({ size = 14, className }: IconProps) {
  return (
    <svg {...strokeProps(size, className)}>
      <path d="M13.5 3.75a1.8 1.8 0 0 1 2.55 2.55L7.1 15.25l-3.6.95.95-3.6 9.05-8.85Z" />
    </svg>
  )
}

export function IconTrash({ size = 14, className }: IconProps) {
  return (
    <svg {...strokeProps(size, className)}>
      <path d="M3.75 5.5h12.5M7.5 5.5V4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1.5M5.25 5.5l.75 10.5a1.5 1.5 0 0 0 1.5 1.4h5a1.5 1.5 0 0 0 1.5-1.4l.75-10.5" />
      <path d="M8.5 9v5M11.5 9v5" />
    </svg>
  )
}

export function IconPlus({ size = 14, className }: IconProps) {
  return (
    <svg {...strokeProps(size, className)}>
      <path d="M10 4.25v11.5M4.25 10h11.5" />
    </svg>
  )
}

export function IconFolderGit({ size = 14, className }: IconProps) {
  return (
    <svg {...strokeProps(size, className)}>
      <path d="M2.75 6a1.75 1.75 0 0 1 1.75-1.75h3.2l1.6 1.75h6.2a1.75 1.75 0 0 1 1.75 1.75v6.5A1.75 1.75 0 0 1 15.5 16h-11a1.75 1.75 0 0 1-1.75-1.75V6Z" />
      <circle cx="8" cy="11.5" r="1.2" />
      <circle cx="12" cy="11.5" r="1.2" />
      <path d="M9.2 11.5h1.6" />
    </svg>
  )
}

export function IconSparkles({ size = 14, className }: IconProps) {
  return (
    <svg {...strokeProps(size, className)}>
      <path d="M10 2.75 11.4 7.6 16.25 9 11.4 10.4 10 15.25 8.6 10.4 3.75 9 8.6 7.6 10 2.75Z" />
      <path d="M15.75 13.25v3M14.25 14.75h3" />
    </svg>
  )
}

export function IconArrowRight({ size = 12, className }: IconProps) {
  return (
    <svg {...strokeProps(size, className)}>
      <path d="M3.5 10h13m-4-4 4 4-4 4" />
    </svg>
  )
}

export function IconCheck({ size = 14, className }: IconProps) {
  return (
    <svg {...strokeProps(size, className)}>
      <path d="m4.25 10.5 3.75 3.75 7.75-8.5" />
    </svg>
  )
}

export function IconClearX({ size = 13, className }: IconProps) {
  return (
    <svg {...strokeProps(size, className)}>
      <path d="M5.5 5.5 14.5 14.5M14.5 5.5l-9 9" />
    </svg>
  )
}

export function IconBrandTomato({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M12 6.2C12 4.3 13.6 3.2 15.5 3.8C14.3 5.2 13 6 12 6.3C11 6 9.7 5.2 8.5 3.8C10.4 3.2 12 4.3 12 6.2Z" fill="#34C759" />
      <rect x="4" y="7.5" width="4.4" height="12" rx="1.6" fill="#FFFFFF" fillOpacity="0.95" />
      <rect x="9.8" y="7.5" width="4.4" height="8.4" rx="1.6" fill="#FFFFFF" fillOpacity="0.88" />
      <rect x="15.6" y="7.5" width="4.4" height="10.4" rx="1.6" fill="#FFFFFF" fillOpacity="0.92" />
    </svg>
  )
}

export function IconTomatoBadge({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="tomato-nav-badge" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF6B57" />
          <stop offset="55%" stopColor="#FF3B30" />
          <stop offset="100%" stopColor="#D70040" />
        </linearGradient>
      </defs>
      <rect x="1.5" y="1.5" width="21" height="21" rx="5.5" fill="url(#tomato-nav-badge)" />
      <path d="M12 6.3C12 4.6 13.4 3.6 15.1 4.1C14 5.4 12.9 6.1 12 6.4C11.1 6.1 10 5.4 8.9 4.1C10.6 3.6 12 4.6 12 6.3Z" fill="#34C759" />
      <rect x="5" y="8" width="3.8" height="10.2" rx="1.3" fill="#FFFFFF" fillOpacity="0.95" />
      <rect x="10.1" y="8" width="3.8" height="7.1" rx="1.3" fill="#FFFFFF" fillOpacity="0.88" />
      <rect x="15.2" y="8" width="3.8" height="8.8" rx="1.3" fill="#FFFFFF" fillOpacity="0.92" />
    </svg>
  )
}
