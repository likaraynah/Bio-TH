export type LinkIcon =
  | 'portfolio'
  | 'github'
  | 'notes'
  | 'projects'
  | 'mail'
  | 'link'
  | 'globe'
  | 'code'
  | 'camera'
  | 'book'

export type SocialIcon =
  | 'github'
  | 'x'
  | 'instagram'
  | 'youtube'
  | 'linkedin'
  | 'mail'

export interface FeaturedLink {
  id: string
  title: string
  subtitle?: string
  url: string
  icon: LinkIcon
}

export interface SocialLink {
  id: string
  label: string
  url: string
  icon: SocialIcon
}

export interface Profile {
  displayName: string
  bio: string
  avatarUrl: string
  links: FeaturedLink[]
  socials: SocialLink[]
}

export const LINK_ICON_OPTIONS: { value: LinkIcon; label: string }[] = [
  { value: 'portfolio', label: 'พอร์ตโฟลิโอ' },
  { value: 'github', label: 'GitHub' },
  { value: 'notes', label: 'บันทึก' },
  { value: 'projects', label: 'โปรเจกต์' },
  { value: 'mail', label: 'อีเมล' },
  { value: 'link', label: 'ลิงก์' },
  { value: 'globe', label: 'เว็บไซต์' },
  { value: 'code', label: 'โค้ด' },
  { value: 'camera', label: 'รูปภาพ' },
  { value: 'book', label: 'หนังสือ' },
]

export const SOCIAL_ICON_OPTIONS: { value: SocialIcon; label: string }[] = [
  { value: 'github', label: 'GitHub' },
  { value: 'x', label: 'X' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'youtube', label: 'YouTube' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'mail', label: 'อีเมล' },
]

/** ค่าเริ่มต้นของหน้าลิงก์ในไบโอ — แก้ไฟล์นี้เพื่อเปลี่ยนโปรไฟล์โดยไม่ต้องเปิดหน้าปรับแต่ง */
export const defaultProfile: Profile = {
  displayName: 'มินตรา แสงทอง',
  bio: 'นักออกแบบผลิตภัณฑ์ · สร้างของที่ใช้ง่าย สวย และอยู่ได้นาน',
  avatarUrl: '',
  links: [
    {
      id: 'portfolio',
      title: 'พอร์ตโฟลิโอ',
      subtitle: 'ผลงานที่คัดสรร',
      url: 'https://likaraynah.github.io/likaraynah/',
      icon: 'portfolio',
    },
    {
      id: 'github',
      title: 'GitHub',
      subtitle: 'โค้ดและโปรเจกต์เปิด',
      url: 'https://github.com',
      icon: 'github',
    },
    {
      id: 'notes',
      title: 'บันทึก',
      subtitle: 'บทความและโน้ตสั้น ๆ',
      url: 'https://example.com/notes',
      icon: 'notes',
    },
    {
      id: 'projects',
      title: 'โปรเจกต์',
      subtitle: 'งานที่กำลังทำอยู่',
      url: 'https://example.com/projects',
      icon: 'projects',
    },
    {
      id: 'reading',
      title: 'รายการอ่าน',
      subtitle: 'หนังสือและบทความที่ชอบ',
      url: 'https://example.com/reading',
      icon: 'book',
    },
    {
      id: 'contact',
      title: 'ติดต่อ',
      subtitle: 'ส่งข้อความถึงฉัน',
      url: 'mailto:hello@example.com',
      icon: 'mail',
    },
  ],
  socials: [
    { id: 'github', label: 'GitHub', url: 'https://github.com', icon: 'github' },
    { id: 'x', label: 'X', url: 'https://x.com', icon: 'x' },
    { id: 'instagram', label: 'Instagram', url: 'https://instagram.com', icon: 'instagram' },
    { id: 'youtube', label: 'YouTube', url: 'https://youtube.com', icon: 'youtube' },
    { id: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com', icon: 'linkedin' },
    { id: 'email', label: 'อีเมล', url: 'mailto:hello@example.com', icon: 'mail' },
  ],
}
