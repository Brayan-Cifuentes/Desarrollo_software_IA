import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface BtnProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary' | 'ghost' | 'danger'
  size?: 'default' | 'sm' | 'icon'
  children: ReactNode
}

export function Btn({
  variant = 'default',
  size = 'default',
  className = '',
  children,
  ...rest
}: BtnProps) {
  const variantClass = variant === 'default' ? '' : variant
  const sizeClass = size === 'default' ? '' : size
  const cls = ['btn', variantClass, sizeClass, className].filter(Boolean).join(' ')

  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  )
}
