import { FeaturedIcon, IconArrow } from '../icons'
import { isExternalHttpUrl, sanitizeLinkUrl } from '../lib/urls'
import type { FeaturedLink } from '../profile'

interface FeaturedLinksProps {
  links: FeaturedLink[]
}

export function FeaturedLinks({ links }: FeaturedLinksProps) {
  if (links.length === 0) {
    return <p className="empty-note">ยังไม่มีลิงก์แนะนำ</p>
  }

  return (
    <nav className="link-stack" aria-label="ลิงก์แนะนำ">
      {links.map((link) => {
        const href = sanitizeLinkUrl(link.url)
        if (!href) return null
        const external = isExternalHttpUrl(href)
        return (
          <a
            key={link.id}
            className="link-card"
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
          >
            <span className="link-icon-wrap">
              <FeaturedIcon name={link.icon} className="link-icon" />
            </span>
            <span className="link-copy">
              <span className="link-title">{link.title}</span>
              {link.subtitle ? <span className="link-subtitle">{link.subtitle}</span> : null}
            </span>
            <IconArrow className="link-arrow" />
          </a>
        )
      })}
    </nav>
  )
}
