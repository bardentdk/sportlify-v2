'use client'

export function Avatar({ name = '', size = 'md', src = null, className = '' }) {
  const sizes = {
    xs: 'w-7 h-7 text-xs',
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-14 h-14 text-lg',
    xl: 'w-20 h-20 text-2xl',
  }

  const initials = name
    .split(' ')
    .map(n => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={`avatar object-cover ${sizes[size]} ${className}`}
      />
    )
  }

  return (
    <div className={`avatar ${sizes[size]} ${className}`}>
      {initials || '?'}
    </div>
  )
}
