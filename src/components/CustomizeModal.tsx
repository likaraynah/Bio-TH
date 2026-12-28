import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { IconClose, IconDown, IconPlus, IconTrash, IconUp } from '../icons'
import { fileToAvatarDataUrl } from '../lib/avatar'
import { isSafeAvatarUrl, isSafeLinkUrl } from '../lib/urls'
import {
  LINK_ICON_OPTIONS,
  SOCIAL_ICON_OPTIONS,
  type FeaturedLink,
  type LinkIcon,
  type Profile,
  type SocialIcon,
  type SocialLink,
} from '../profile'

interface CustomizeModalProps {
  profile: Profile
  onClose: () => void
  onSave: (profile: Profile) => void
  onReset: () => void
}

function newId(prefix: string): string {
  return `${prefix}-${crypto.randomUUID()}`
}

function moveItem<T>(items: T[], index: number, direction: -1 | 1): T[] {
  const next = index + direction
  if (next < 0 || next >= items.length) return items
  const copy = [...items]
  const [item] = copy.splice(index, 1)
  copy.splice(next, 0, item)
  return copy
}

export function CustomizeModal({ profile, onClose, onSave, onReset }: CustomizeModalProps) {
  const titleId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const firstFieldRef = useRef<HTMLInputElement>(null)
  const errorRef = useRef<HTMLParagraphElement>(null)
  const [draft, setDraft] = useState<Profile>(() => structuredClone(profile))
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState(false)
  const [fileName, setFileName] = useState('')

  useEffect(() => {
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
    firstFieldRef.current?.focus()
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = originalOverflow
      previouslyFocused?.focus()
    }
  }, [onClose])

  function updateLink(id: string, patch: Partial<FeaturedLink>) {
    setDraft((current) => ({
      ...current,
      links: current.links.map((link) => (link.id === id ? { ...link, ...patch } : link)),
    }))
  }

  function updateSocial(id: string, patch: Partial<SocialLink>) {
    setDraft((current) => ({
      ...current,
      socials: current.socials.map((social) => (social.id === id ? { ...social, ...patch } : social)),
    }))
  }

  function showError(message: string, field?: HTMLElement | null) {
    setError(message)
    window.requestAnimationFrame(() => {
      errorRef.current?.scrollIntoView({ block: 'nearest' })
      field?.focus()
    })
  }

  async function onAvatarFile(file: File | undefined) {
    if (!file) return
    setUploading(true)
    setError('')
    setFileName(file.name)
    try {
      const dataUrl = await fileToAvatarDataUrl(file)
      setDraft((current) => ({ ...current, avatarUrl: dataUrl }))
    } catch (cause) {
      setFileName('')
      showError(cause instanceof Error ? cause.message : 'อัปโหลดรูปไม่สำเร็จ')
    } finally {
      setUploading(false)
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const displayName = draft.displayName.trim()
    if (!displayName) {
      showError('กรุณากรอกชื่อที่แสดง', firstFieldRef.current)
      return
    }
    if (!isSafeAvatarUrl(draft.avatarUrl)) {
      showError('ลิงก์รูปโปรไฟล์ต้องเป็น http, https หรือไฟล์รูปภาพ')
      return
    }

    const links: FeaturedLink[] = []
    for (const link of draft.links) {
      const title = link.title.trim()
      const url = link.url.trim()
      if (!title && !url) continue
      if (!title || !isSafeLinkUrl(url)) {
        const selector = title ? `[data-link-url="${link.id}"]` : `[data-link-id="${link.id}"]`
        const field = dialogRef.current?.querySelector<HTMLElement>(selector)
        showError('ลิงก์แนะนำต้องมีชื่อ และ URL ที่ขึ้นต้นด้วย http, https หรือ mailto', field)
        return
      }
      links.push({
        ...link,
        title,
        subtitle: link.subtitle?.trim() || undefined,
        url,
      })
    }

    const socials: SocialLink[] = []
    for (const social of draft.socials) {
      const url = social.url.trim()
      if (!url) continue
      if (!isSafeLinkUrl(url)) {
        const field = dialogRef.current?.querySelector<HTMLElement>(`[data-social-id="${social.id}"]`)
        showError('ลิงก์โซเชียลต้องขึ้นต้นด้วย http, https หรือ mailto', field)
        return
      }
      socials.push({
        ...social,
        label: social.label.trim() || social.icon,
        url,
      })
    }

    try {
      onSave({
        displayName,
        bio: draft.bio.trim(),
        avatarUrl: draft.avatarUrl.trim(),
        links,
        socials,
      })
    } catch {
      showError('บันทึกไม่สำเร็จ พื้นที่จัดเก็บอาจเต็ม ลองใช้รูปที่เล็กลง')
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        ref={dialogRef}
        className="modal-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="modal-header">
          <div>
            <p className="modal-kicker">สำหรับเจ้าของหน้า</p>
            <h2 id={titleId}>ปรับแต่งโปรไฟล์</h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="ปิดหน้าต่างปรับแต่ง">
            <IconClose className="icon" />
          </button>
        </header>

        <form className="modal-form" onSubmit={handleSubmit}>
          <section className="form-section">
            <h3>โปรไฟล์</h3>
            <label className="field">
              <span>ชื่อที่แสดง</span>
              <input
                ref={firstFieldRef}
                value={draft.displayName}
                onChange={(event) => setDraft((current) => ({ ...current, displayName: event.target.value }))}
                autoComplete="name"
              />
            </label>
            <label className="field">
              <span>ประวัติสั้น ๆ</span>
              <textarea
                rows={3}
                value={draft.bio}
                onChange={(event) => setDraft((current) => ({ ...current, bio: event.target.value }))}
              />
            </label>
            <label className="field">
              <span>ลิงก์รูปโปรไฟล์</span>
              <input
                value={draft.avatarUrl.startsWith('data:') ? '' : draft.avatarUrl}
                placeholder="https://"
                onChange={(event) => setDraft((current) => ({ ...current, avatarUrl: event.target.value }))}
              />
            </label>
            <div className="field">
              <span>หรืออัปโหลดรูปจากเครื่อง</span>
              <label className="file-picker">
                <input
                  type="file"
                  accept="image/*"
                  disabled={uploading}
                  onChange={(event) => {
                    void onAvatarFile(event.target.files?.[0])
                    event.target.value = ''
                  }}
                />
                <span className="file-picker-button">{uploading ? 'กำลังอัปโหลด…' : 'เลือกรูปภาพ'}</span>
                <span className="file-picker-name">{fileName || 'ยังไม่ได้เลือกไฟล์'}</span>
              </label>
            </div>
            {draft.avatarUrl ? (
              <button
                type="button"
                className="text-button"
                onClick={() => setDraft((current) => ({ ...current, avatarUrl: '' }))}
              >
                ใช้รูปเริ่มต้น
              </button>
            ) : null}
          </section>

          <section className="form-section">
            <div className="section-heading">
              <h3>ลิงก์แนะนำ</h3>
              <button
                type="button"
                className="ghost-button"
                onClick={() =>
                  setDraft((current) => ({
                    ...current,
                    links: [
                      ...current.links,
                      { id: newId('link'), title: '', subtitle: '', url: 'https://', icon: 'link' },
                    ],
                  }))
                }
              >
                <IconPlus className="icon-sm" />
                เพิ่มลิงก์
              </button>
            </div>
            {draft.links.map((link, index) => (
              <article key={link.id} className="editor-card">
                <div className="editor-toolbar">
                  <span>ลิงก์ {index + 1}</span>
                  <div className="editor-actions">
                    <button
                      type="button"
                      className="icon-button compact"
                      aria-label={`เลื่อนลิงก์ ${index + 1} ขึ้น`}
                      disabled={index === 0}
                      onClick={() =>
                        setDraft((current) => ({ ...current, links: moveItem(current.links, index, -1) }))
                      }
                    >
                      <IconUp className="icon-sm" />
                    </button>
                    <button
                      type="button"
                      className="icon-button compact"
                      aria-label={`เลื่อนลิงก์ ${index + 1} ลง`}
                      disabled={index === draft.links.length - 1}
                      onClick={() =>
                        setDraft((current) => ({ ...current, links: moveItem(current.links, index, 1) }))
                      }
                    >
                      <IconDown className="icon-sm" />
                    </button>
                    <button
                      type="button"
                      className="icon-button compact"
                      aria-label={`ลบลิงก์ ${index + 1}`}
                      onClick={() =>
                        setDraft((current) => ({
                          ...current,
                          links: current.links.filter((item) => item.id !== link.id),
                        }))
                      }
                    >
                      <IconTrash className="icon-sm" />
                    </button>
                  </div>
                </div>
                <label className="field">
                  <span>ชื่อ</span>
                  <input
                    data-link-id={link.id}
                    value={link.title}
                    onChange={(event) => updateLink(link.id, { title: event.target.value })}
                  />
                </label>
                <label className="field">
                  <span>คำอธิบายสั้น ๆ</span>
                  <input
                    value={link.subtitle ?? ''}
                    onChange={(event) => updateLink(link.id, { subtitle: event.target.value })}
                  />
                </label>
                <label className="field">
                  <span>URL</span>
                  <input
                    data-link-url={link.id}
                    value={link.url}
                    onChange={(event) => updateLink(link.id, { url: event.target.value })}
                  />
                </label>
                <label className="field">
                  <span>ไอคอน</span>
                  <select
                    value={link.icon}
                    onChange={(event) => updateLink(link.id, { icon: event.target.value as LinkIcon })}
                  >
                    {LINK_ICON_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
              </article>
            ))}
          </section>

          <section className="form-section">
            <div className="section-heading">
              <h3>โซเชียล</h3>
              <button
                type="button"
                className="ghost-button"
                onClick={() =>
                  setDraft((current) => ({
                    ...current,
                    socials: [
                      ...current.socials,
                      { id: newId('social'), label: 'ลิงก์ใหม่', url: 'https://', icon: 'mail' },
                    ],
                  }))
                }
              >
                <IconPlus className="icon-sm" />
                เพิ่มโซเชียล
              </button>
            </div>
            {draft.socials.map((social, index) => (
              <article key={social.id} className="editor-card">
                <div className="editor-toolbar">
                  <span>โซเชียล {index + 1}</span>
                  <div className="editor-actions">
                    <button
                      type="button"
                      className="icon-button compact"
                      aria-label={`เลื่อนโซเชียล ${index + 1} ขึ้น`}
                      disabled={index === 0}
                      onClick={() =>
                        setDraft((current) => ({ ...current, socials: moveItem(current.socials, index, -1) }))
                      }
                    >
                      <IconUp className="icon-sm" />
                    </button>
                    <button
                      type="button"
                      className="icon-button compact"
                      aria-label={`เลื่อนโซเชียล ${index + 1} ลง`}
                      disabled={index === draft.socials.length - 1}
                      onClick={() =>
                        setDraft((current) => ({ ...current, socials: moveItem(current.socials, index, 1) }))
                      }
                    >
                      <IconDown className="icon-sm" />
                    </button>
                    <button
                      type="button"
                      className="icon-button compact"
                      aria-label={`ลบโซเชียล ${index + 1}`}
                      onClick={() =>
                        setDraft((current) => ({
                          ...current,
                          socials: current.socials.filter((item) => item.id !== social.id),
                        }))
                      }
                    >
                      <IconTrash className="icon-sm" />
                    </button>
                  </div>
                </div>
                <label className="field">
                  <span>ชื่อที่อ่านได้</span>
                  <input
                    value={social.label}
                    onChange={(event) => updateSocial(social.id, { label: event.target.value })}
                  />
                </label>
                <label className="field">
                  <span>แพลตฟอร์ม</span>
                  <select
                    value={social.icon}
                    onChange={(event) => {
                      const icon = event.target.value as SocialIcon
                      const option = SOCIAL_ICON_OPTIONS.find((item) => item.value === icon)
                      updateSocial(social.id, { icon, label: option?.label ?? social.label })
                    }}
                  >
                    {SOCIAL_ICON_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>URL</span>
                  <input
                    data-social-id={social.id}
                    value={social.url}
                    onChange={(event) => updateSocial(social.id, { url: event.target.value })}
                  />
                </label>
              </article>
            ))}
          </section>

          <footer className="modal-footer">
            {error ? (
              <p ref={errorRef} className="form-error" role="alert">
                {error}
              </p>
            ) : null}
            <div className="modal-footer-row">
              <button
                type="button"
                className="text-button danger"
                onClick={() => {
                  if (window.confirm('คืนค่าโปรไฟล์เริ่มต้นจากไฟล์ตั้งค่าหรือไม่')) onReset()
                }}
              >
                คืนค่าเริ่มต้น
              </button>
              <div className="modal-footer-actions">
                <button type="button" className="ghost-button" onClick={onClose}>
                  ยกเลิก
                </button>
                <button type="submit" className="primary-button">
                  บันทึก
                </button>
              </div>
            </div>
          </footer>
        </form>
      </div>
    </div>
  )
}
