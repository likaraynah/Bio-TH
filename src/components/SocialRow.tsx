import { SocialGlyph } from '../icons'
import { isExternalHttpUrl, sanitizeLinkUrl } from '../lib/urls'
import type { SocialLink } from '../profile'

interface SocialRowProps {
  socials: SocialLink[]
}

export function SocialRow({ socials }: SocialRowProps) {
  if (socials.length === 0) return null

  return (
    <nav className="social-row" aria-label="โซเชียลมีเดีย">
      {socials.map((social) => {
        const href = sanitizeLinkUrl(social.url)
        if (!href) return null
        const external = isExternalHttpUrl(href)
        return (
          <a
            key={social.id}
            className="social-button"
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            aria-label={social.label}
            title={social.label}
          >
            <SocialGlyph name={social.icon} className="social-icon" />
          </a>
        )
      })}
    </nav>
  )
}
