const MAX_EDGE = 512
const JPEG_QUALITY = 0.86

export async function fileToAvatarDataUrl(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('กรุณาเลือกไฟล์รูปภาพ')
  }

  const bitmap = await createImageBitmap(file)
  const canvas = document.createElement('canvas')
  canvas.width = MAX_EDGE
  canvas.height = MAX_EDGE
  const context = canvas.getContext('2d')
  if (!context) {
    bitmap.close()
    throw new Error('ไม่สามารถประมวลผลรูปภาพได้')
  }

  const scale = Math.max(MAX_EDGE / bitmap.width, MAX_EDGE / bitmap.height)
  const width = bitmap.width * scale
  const height = bitmap.height * scale
  context.drawImage(bitmap, (MAX_EDGE - width) / 2, (MAX_EDGE - height) / 2, width, height)
  bitmap.close()
  return canvas.toDataURL('image/jpeg', JPEG_QUALITY)
}

const THAI_LEADING_VOWELS = new Set(['เ', 'แ', 'โ', 'ใ', 'ไ'])

function firstGlyph(part: string): string {
  const chars = [...part]
  for (const char of chars) {
    if (THAI_LEADING_VOWELS.has(char)) continue
    return char
  }
  return chars[0] ?? ''
}

export function initialsFromName(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  if (parts.length === 0) return '•'
  if (parts.length === 1) {
    const chars = [...parts[0]].filter((char) => !THAI_LEADING_VOWELS.has(char))
    return (chars.slice(0, 2).join('') || parts[0].slice(0, 2)).toUpperCase()
  }
  return `${firstGlyph(parts[0])}${firstGlyph(parts[1])}`.toUpperCase()
}
