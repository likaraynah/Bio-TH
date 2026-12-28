import { defaultProfile, type FeaturedLink, type LinkIcon, type Profile, type SocialIcon, type SocialLink } from '../profile'
import { isSafeAvatarUrl, isSafeLinkUrl } from './urls'

export const THEME_KEY = 'linkbio.theme'
export const PROFILE_KEY = 'linkbio.profile'

export type Theme = 'light' | 'dark'

const LINK_ICONS = new Set<LinkIcon>([
  'portfolio',
  'github',
  'notes',
  'projects',
  'mail',
  'link',
  'globe',
  'code',
  'camera',
  'book',
])

const SOCIAL_ICONS = new Set<SocialIcon>([
  'github',
  'x',
  'instagram',
  'youtube',
  'linkedin',
  'mail',
])

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function asString(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback
}

function parseLink(value: unknown, index: number): FeaturedLink | null {
  if (!isRecord(value)) return null
  const title = asString(value.title).trim()
  const url = asString(value.url).trim()
  if (!title || !isSafeLinkUrl(url)) return null
  const icon = asString(value.icon) as LinkIcon
  return {
    id: asString(value.id, `link-${index}`),
    title,
    subtitle: asString(value.subtitle).trim() || undefined,
    url,
    icon: LINK_ICONS.has(icon) ? icon : 'link',
  }
}

function parseSocial(value: unknown, index: number): SocialLink | null {
  if (!isRecord(value)) return null
  const url = asString(value.url).trim()
  if (!isSafeLinkUrl(url)) return null
  const icon = asString(value.icon) as SocialIcon
  const label = asString(value.label).trim() || 'โซเชียล'
  return {
    id: asString(value.id, `social-${index}`),
    label,
    url,
    icon: SOCIAL_ICONS.has(icon) ? icon : 'mail',
  }
}

export function parseProfile(value: unknown): Profile | null {
  if (!isRecord(value)) return null
  const displayName = asString(value.displayName).trim()
  if (!displayName) return null
  const avatarUrl = asString(value.avatarUrl).trim()
  const links = Array.isArray(value.links)
    ? value.links.map(parseLink).filter((item): item is FeaturedLink => item !== null)
    : []
  const socials = Array.isArray(value.socials)
    ? value.socials.map(parseSocial).filter((item): item is SocialLink => item !== null)
    : []

  return {
    displayName,
    bio: asString(value.bio).trim(),
    avatarUrl: isSafeAvatarUrl(avatarUrl) ? avatarUrl : '',
    links,
    socials,
  }
}

export function loadProfile(): Profile {
  try {
    const raw = localStorage.getItem(PROFILE_KEY)
    if (!raw) return structuredClone(defaultProfile)
    const parsed = parseProfile(JSON.parse(raw) as unknown)
    return parsed ?? structuredClone(defaultProfile)
  } catch {
    return structuredClone(defaultProfile)
  }
}

export function saveProfile(profile: Profile): void {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile))
}

export function clearProfile(): void {
  localStorage.removeItem(PROFILE_KEY)
}

export function readStoredTheme(): Theme | null {
  try {
    const stored = localStorage.getItem(THEME_KEY)
    return stored === 'light' || stored === 'dark' ? stored : null
  } catch {
    return null
  }
}

export function preferredTheme(): Theme {
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function loadTheme(): Theme {
  return readStoredTheme() ?? preferredTheme()
}

export function saveTheme(theme: Theme): void {
  localStorage.setItem(THEME_KEY, theme)
}

export function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute('data-theme', theme)
  document.documentElement.style.colorScheme = theme
}
