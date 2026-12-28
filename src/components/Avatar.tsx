import { useState } from 'react'
import { initialsFromName } from '../lib/avatar'
import { isSafeAvatarUrl } from '../lib/urls'

interface AvatarProps {
  name: string
  src: string
}

export function Avatar({ name, src }: AvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const safeSrc = isSafeAvatarUrl(src) ? src.trim() : ''
  const showImage = Boolean(safeSrc) && failedSrc !== safeSrc
  const initials = initialsFromName(name)

  return (
    <div className="avatar" aria-hidden={showImage ? undefined : true}>
      {showImage ? (
        <img
          className="avatar-image"
          src={safeSrc}
          alt=""
          onError={() => setFailedSrc(safeSrc)}
        />
      ) : (
        <svg className="avatar-fallback" viewBox="0 0 96 96" role="img" aria-label={`รูปโปรไฟล์ของ ${name}`}>
          <defs>
            <linearGradient id="avatar-fill" x1="12" y1="8" x2="86" y2="90" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--avatar-from)" />
              <stop offset="100%" stopColor="var(--avatar-to)" />
            </linearGradient>
          </defs>
          <circle cx="48" cy="48" r="48" fill="url(#avatar-fill)" />
          <circle cx="48" cy="48" r="34" fill="none" stroke="var(--avatar-ring)" strokeWidth="1.25" />
          <text
            x="48"
            y="54"
            textAnchor="middle"
            fill="var(--avatar-ink)"
            fontFamily="IBM Plex Sans Thai, IBM Plex Sans, sans-serif"
            fontSize="26"
            fontWeight="600"
          >
            {initials}
          </text>
        </svg>
      )}
    </div>
  )
}
