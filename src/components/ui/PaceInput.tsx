import { useController, type Control, type FieldPathByValue, type FieldPathValue, type FieldValues, type UseControllerProps } from 'react-hook-form'
import { useRef } from 'react'
import clsx from 'clsx'

type StringFieldPath<T extends FieldValues> =
  | FieldPathByValue<T, string>
  | FieldPathByValue<T, string | undefined>

interface PaceInputProps<T extends FieldValues, TName extends StringFieldPath<T>> {
  name: TName
  control: Control<T>
  label: string
  helperText?: string
  rules?: UseControllerProps<T, TName>['rules']
}

export const PaceInput = <T extends FieldValues, TName extends StringFieldPath<T>>({
  name,
  control,
  label,
  helperText,
  rules,
}: PaceInputProps<T, TName>) => {
  const {
    field,
    fieldState: { error, isTouched },
  } = useController<T, TName>({
    name,
    control,
    rules,
    defaultValue: '' as FieldPathValue<T, TName>,
  })

  // internal refs for focus management
  const minuteRef = useRef<HTMLInputElement>(null)
  const secondRef = useRef<HTMLInputElement>(null)

  // parse "6:24" → { minutes: "6", seconds: "24" }
  const [minutes = '', seconds = ''] =
    (typeof field.value === 'string' ? field.value : '').split(':')

  const handleMinuteChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 2)
    field.onChange(`${val}:${seconds}`)
    // auto-jump to seconds when 2 digits entered
    if (val.length === 2) secondRef.current?.focus()
  }

  const handleSecondChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 2)
    const clamped = Math.min(Number(raw), 59).toString().padStart(raw.length, '0')
    field.onChange(`${minutes}:${clamped}`)
  }

  // jump back to minutes on backspace when seconds is empty
  const handleSecondKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && seconds === '') {
      minuteRef.current?.focus()
    }
  }

  const isSuccess = isTouched && !error && minutes && seconds

  const segmentClass = clsx(
    'w-12 bg-transparent text-center text-white text-sm font-medium',
    'outline-none placeholder:text-zinc-600',
    'focus:text-brand-orange transition-colors duration-150'
  )

  const containerClass = clsx(
    'flex items-center gap-1 rounded-xl border px-4 py-3',
    'bg-brand-card transition-all duration-200',
    error     && 'border-red-500/70 focus-within:ring-2 focus-within:ring-red-500/20',
    isSuccess && 'border-green-500/50 focus-within:ring-2 focus-within:ring-green-500/20',
    !error && !isSuccess && 'border-brand-border hover:border-zinc-600 focus-within:border-brand-orange focus-within:ring-2 focus-within:ring-brand-orange/20',
  )

  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label className="label-field">{label}</label>

      <div className={containerClass}>
        {/* Minutes */}
        <input
          ref={minuteRef}
          type="text"
          inputMode="numeric"
          value={minutes}
          onChange={handleMinuteChange}
          onBlur={field.onBlur}
          placeholder="mm"
          className={segmentClass}
        />

        {/* Separator */}
        <span className="text-zinc-500 font-medium select-none">:</span>

        {/* Seconds */}
        <input
          ref={secondRef}
          type="text"
          inputMode="numeric"
          value={seconds}
          onChange={handleSecondChange}
          onKeyDown={handleSecondKeyDown}
          onBlur={field.onBlur}
          placeholder="ss"
          className={segmentClass}
        />

        {/* Unit badge */}
        <span className="ml-auto text-xs text-brand-muted select-none">
          min/km
        </span>

        {/* Status icon */}
        {(error || isSuccess) && (
          <span className={clsx('text-xs', error ? 'text-red-400' : 'text-green-400')}>
            {error ? '⚠' : '✓'}
          </span>
        )}
      </div>

      {error ? (
        <span className="text-xs text-red-400">↳ {error.message}</span>
      ) : helperText ? (
        <span className="text-xs text-brand-muted">{helperText}</span>
      ) : null}
    </div>
  )
}