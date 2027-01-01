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
  displayName: 'Saharat Yokthuan',
  bio: 'นักพัฒนาจากประเทศไทย สร้างเว็บแอปภาษาไทยที่ใช้งานได้จริง',
  avatarUrl: 'https://avatars.githubusercontent.com/u/373247560?v=4',
  links: [
    {
      id: 'portfolio',
      title: 'พอร์ตโฟลิโอ',
      subtitle: 'ผลงานและเว็บแอปภาษาไทย',
      url: 'https://likaraynah.vercel.app',
      icon: 'portfolio',
    },
    {
      id: 'github',
      title: 'GitHub',
      subtitle: 'โค้ดและโปรเจกต์โอเพนซอร์ส',
      url: 'https://github.com/likaraynah',
      icon: 'github',
    },
    {
      id: 'projects',
      title: 'โปรเจกต์',
      subtitle: 'เว็บแอปที่สร้างขึ้น',
      url: 'https://likaraynah.vercel.app/projects',
      icon: 'projects',
    },
    {
      id: 'line',
      title: 'LINE',
      subtitle: 'เพิ่มเพื่อนทาง LINE',
      url: 'https://line.me/ti/p/EXpe9RS-fJ',
      icon: 'link',
    },
    {
      id: 'contact',
      title: 'อีเมล',
      subtitle: 'ส่งข้อความถึงผม',
      url: 'mailto:saharatyokthuan@gmail.com',
      icon: 'mail',
    },
  ],
  socials: [
    { id: 'github', label: 'GitHub', url: 'https://github.com/likaraynah', icon: 'github' },
    { id: 'x', label: 'X', url: 'https://x.com/saharat_yok', icon: 'x' },
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/saharat_yok/', icon: 'instagram' },
    { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/saharat-y-070080414', icon: 'linkedin' },
    { id: 'email', label: 'อีเมล', url: 'mailto:saharatyokthuan@gmail.com', icon: 'mail' },
  ],
}
