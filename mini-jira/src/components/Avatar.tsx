interface AvatarProps {
  name: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

function nameHash(name: string): string {
  let h = 0
  for (let i = 0; i < name.length; i++) h = ((h * 31) + name.charCodeAt(i)) >>> 0
  return `c${(h % 7) + 1}`
}

function initials(name: string): string {
  const parts = name.trim().split(' ')
  return (parts[0][0] + (parts[1]?.[0] ?? '')).toUpperCase()
}

export function Avatar({ name, size, className = '' }: AvatarProps) {
  const sizeClass = size === 'sm' ? 'sm' : size === 'lg' ? 'lg' : ''
  return (
    <div
      className={`avatar ${nameHash(name)} ${sizeClass} ${className}`.trim()}
      title={name}
    >
      {initials(name)}
    </div>
  )
}
