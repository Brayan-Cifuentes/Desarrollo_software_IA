import { Icon } from './Icon'

interface SearchBarProps {
  placeholder?: string
  value: string
  onChange: (value: string) => void
  width?: number
}

export function SearchBar({ placeholder = 'Buscar…', value, onChange, width = 240 }: SearchBarProps) {
  return (
    <div className="search">
      <Icon name="Search" size={13} />
      <input
        className="input"
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{ width }}
      />
    </div>
  )
}
