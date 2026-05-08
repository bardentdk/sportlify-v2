'use client'

export function Input({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  name,
  required = false,
  error,
  icon: Icon = null,
  hint,
  className = '',
  as = 'input',
  rows = 3,
  options = [],
  ...props
}) {
  const inputClass = `input-field ${Icon ? 'pl-10' : ''} ${error ? 'border-red-500 focus:shadow-none' : ''} ${className}`

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-semibold text-[var(--text-primary)]">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]">
            <Icon size={16} />
          </div>
        )}
        {as === 'textarea' ? (
          <textarea
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            rows={rows}
            className={inputClass}
            style={{ resize: 'vertical' }}
            {...props}
          />
        ) : as === 'select' ? (
          <select
            name={name}
            value={value}
            onChange={onChange}
            required={required}
            className={inputClass}
            {...props}
          >
            {options.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        ) : (
          <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            className={inputClass}
            {...props}
          />
        )}
      </div>
      {hint && <p className="text-xs text-[var(--text-muted)]">{hint}</p>}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}
