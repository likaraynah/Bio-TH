import type { ReactNode } from 'react'
import type { LinkIcon, SocialIcon } from './profile'

interface IconProps {
  className?: string
}

function Svg({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export function IconSun({ className }: IconProps) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v1.5M12 19.5V21M4.93 4.93l1.06 1.06M18.01 18.01l1.06 1.06M3 12h1.5M19.5 12H21M4.93 19.07l1.06-1.06M18.01 5.99l1.06-1.06" />
    </Svg>
  )
}

export function IconMoon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 7 7 0 1 0 20 14.5Z" />
    </Svg>
  )
}

export function IconEdit({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </Svg>
  )
}

export function IconArrow({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </Svg>
  )
}

export function IconClose({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Svg>
  )
}

export function IconPlus({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M12 5v14M5 12h14" />
    </Svg>
  )
}

export function IconTrash({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M4 7h16" />
      <path d="M9 7V5h6v2" />
      <path d="M7 7l1 13h8l1-13" />
    </Svg>
  )
}

export function IconUp({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="m6 14 6-6 6 6" />
    </Svg>
  )
}

export function IconDown({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="m6 10 6 6 6-6" />
    </Svg>
  )
}

function IconPortfolio({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="3.5" y="7" width="17" height="13" rx="2" />
      <path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7" />
    </Svg>
  )
}

function IconGithub({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.71.11 2.51.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.86v2.76c0 .26.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  )
}

function IconNotes({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M7 4h8l4 4v12H7z" />
      <path d="M15 4v4h4" />
      <path d="M10 12h6M10 16h4" />
    </Svg>
  )
}

function IconProjects({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.4" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.4" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.4" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.4" />
    </Svg>
  )
}

function IconMail({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </Svg>
  )
}

function IconLink({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M10 13a5 5 0 0 0 7.07 0l1.41-1.41a5 5 0 0 0-7.07-7.07L10 5.93" />
      <path d="M14 11a5 5 0 0 0-7.07 0L5.5 12.43a5 5 0 0 0 7.07 7.07L14 18.07" />
    </Svg>
  )
}

function IconGlobe({ className }: IconProps) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17" />
      <path d="M12 3.5c2.4 2.4 3.6 5.3 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.3-3.6-8.5s1.2-6.1 3.6-8.5Z" />
    </Svg>
  )
}

function IconCode({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="m8 8-4 4 4 4" />
      <path d="m16 8 4 4-4 4" />
      <path d="m13 6-2 12" />
    </Svg>
  )
}

function IconCamera({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M4 8.5h3l1.4-2h7.2L17 8.5h3v10H4z" />
      <circle cx="12" cy="13.2" r="3" />
    </Svg>
  )
}

function IconBook({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H19v16H7.5A2.5 2.5 0 0 0 5 21.5Z" />
      <path d="M5 5.5v16" />
    </Svg>
  )
}

function IconX({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14.7 10.4 21.2 3h-1.54l-5.64 6.43L9.5 3H3.75l6.82 9.73L3.75 21h1.54l5.96-6.8L14.5 21h5.75l-5.55-10.6Zm-2.11 2.4-.69-.97L5.65 4.13h2.37l4.43 6.24.69.97 5.76 8.12h-2.37l-4.94-6.66Z" />
    </svg>
  )
}

function IconInstagram({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </Svg>
  )
}

function IconYoutube({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="2.8" y="6.2" width="18.4" height="11.6" rx="3.2" />
      <path d="m10.4 9.4 5.2 2.6-5.2 2.6z" fill="currentColor" stroke="none" />
    </Svg>
  )
}

function IconLinkedin({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.54 9.25H3.75V20.5h2.79V9.25ZM5.14 3.5a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28ZM20.25 20.5h-2.78v-5.47c0-1.3-.02-2.98-1.82-2.98-1.82 0-2.1 1.42-2.1 2.88v5.57H10.8V9.25h2.67v1.54h.04c.37-.7 1.28-1.82 3.14-1.82 3.36 0 3.98 2.21 3.98 5.08V20.5Z" />
    </svg>
  )
}

const LINK_ICONS: Record<LinkIcon, (props: IconProps) => ReactNode> = {
  portfolio: IconPortfolio,
  github: IconGithub,
  notes: IconNotes,
  projects: IconProjects,
  mail: IconMail,
  link: IconLink,
  globe: IconGlobe,
  code: IconCode,
  camera: IconCamera,
  book: IconBook,
}

const SOCIAL_ICONS: Record<SocialIcon, (props: IconProps) => ReactNode> = {
  github: IconGithub,
  x: IconX,
  instagram: IconInstagram,
  youtube: IconYoutube,
  linkedin: IconLinkedin,
  mail: IconMail,
}

export function FeaturedIcon({ name, className }: { name: LinkIcon; className?: string }) {
  const Icon = LINK_ICONS[name]
  return <Icon className={className} />
}

export function SocialGlyph({ name, className }: { name: SocialIcon; className?: string }) {
  const Icon = SOCIAL_ICONS[name]
  return <Icon className={className} />
}
