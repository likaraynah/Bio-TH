import { useEffect, useState } from 'react'
import { Avatar } from './components/Avatar'
import { CustomizeModal } from './components/CustomizeModal'
import { FeaturedLinks } from './components/FeaturedLinks'
import { SocialRow } from './components/SocialRow'
import { ThemeToggle } from './components/ThemeToggle'
import { IconEdit } from './icons'
import {
  applyTheme,
  clearProfile,
  loadProfile,
  loadTheme,
  saveProfile,
  saveTheme,
  type Theme,
} from './lib/storage'
import { defaultProfile, type Profile } from './profile'

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => loadTheme())
  const [profile, setProfile] = useState<Profile>(() => loadProfile())
  const [editing, setEditing] = useState(false)

  useEffect(() => {
    applyTheme(theme)
    saveTheme(theme)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0c0d10' : '#f3f1ec')
  }, [theme])

  useEffect(() => {
    document.title = `${profile.displayName} · ลิงก์`
  }, [profile.displayName])

  function toggleTheme() {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }

  function handleSave(next: Profile) {
    saveProfile(next)
    setProfile(next)
    setEditing(false)
  }

  function handleReset() {
    clearProfile()
    setProfile(structuredClone(defaultProfile))
    setEditing(false)
  }

  return (
    <div className="page">
      <div className="top-bar">
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
        <button
          type="button"
          className="icon-button subtle"
          onClick={() => setEditing(true)}
          aria-label="ปรับแต่ง"
          title="ปรับแต่ง"
        >
          <IconEdit className="icon" />
        </button>
      </div>

      <main className="shell">
        <header className="profile-header">
          <Avatar name={profile.displayName} src={profile.avatarUrl} />
          <h1>{profile.displayName}</h1>
          {profile.bio ? <p className="bio">{profile.bio}</p> : null}
        </header>

        <FeaturedLinks links={profile.links} />
        <SocialRow socials={profile.socials} />
      </main>

      {editing ? (
        <CustomizeModal
          profile={profile}
          onClose={() => setEditing(false)}
          onSave={handleSave}
          onReset={handleReset}
        />
      ) : null}
    </div>
  )
}
