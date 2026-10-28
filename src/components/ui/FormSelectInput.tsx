import { useController, type Control, type FieldValues, type Path } from 'react-hook-form'
import clsx from 'clsx'

interface SelectOption {
  value: string
  label: string
}

interface FormSelectProps<T extends FieldValues> {
  name: Path<T>
  control: Control<T>
  label: string
  options: SelectOption[]
  placeholder?: string
  helperText?: string
  rules?: object
}

export const FormSelect = <T extends FieldValues>({
  name,
  control,
  label,
  options,
  placeholder = 'Select...',
  helperText,
  rules,
}: FormSelectProps<T>) => {
  const {
    field,
    fieldState: { error, isTouched },
  } = useController({ name, control, rules })

  const isSuccess = isTouched && !error && field.value

  return (
    <div className="flex flex-col gap-1.5 w-full">

      <label htmlFor={name} className="label-field">
        {label}
      </label>

      <div className="relative">
        <select
          {...field}
          id={name}
          className={clsx(
            // base — same language as FormInput so they feel like siblings
            'w-full appearance-none rounded-xl bg-brand-card px-4 py-3',
            'text-sm text-white border outline-none cursor-pointer',
            'transition-all duration-200',
            // empty = muted, selected = white (CSS can't do this, we handle via JS below)
            !field.value && 'text-brand-muted',
            // border states — mirrors FormInput exactly
            error     && 'border-red-500/70 focus:border-red-500 focus:ring-2 focus:ring-red-500/20',
            isSuccess && 'border-green-500/50 focus:border-green-500 focus:ring-2 focus:ring-green-500/20',
            !error && !isSuccess && 'border-brand-border hover:border-zinc-600 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20',
          )}
        >
          <option value="" disabled>{placeholder}</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {/* Chevron — replaces native arrow */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
          {error ? (
            <span className="text-red-400 text-xs">⚠</span>
          ) : isSuccess ? (
            <span className="text-green-400 text-xs">✓</span>
          ) : (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path
                d="M2 4L6 8L10 4"
                stroke="#71717a"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </div>
      </div>

      {error ? (
        <span className="text-xs text-red-400">↳ {error.message}</span>
      ) : helperText ? (
        <span className="text-xs text-brand-muted">{helperText}</span>
      ) : null}

    </div>
  )
}