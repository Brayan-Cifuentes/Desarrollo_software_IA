import { Avatar } from './Avatar'

interface AvatarStackProps {
  names: string[]
  size?: 'sm' | 'md'
  max?: number
}

export function AvatarStack({ names, size = 'md', max = 3 }: AvatarStackProps) {
  const shown = names.slice(0, max)
  const rest = names.length - shown.length
  return (
    <div className="avatar-stack">
      {shown.map((name, i) => (
        <Avatar key={i} name={name} size={size} />
      ))}
      {rest > 0 && (
        <div
          className={`avatar ${size === 'sm' ? 'sm' : ''}`.trim()}
          style={{ background: '#c7c7cc', color: '#1d1d1f' }}
        >
          +{rest}
        </div>
      )}
    </div>
  )
}
