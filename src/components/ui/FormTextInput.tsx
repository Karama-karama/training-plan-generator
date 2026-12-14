import { useController, type Control, type FieldValues, type Path, type RegisterOptions } from 'react-hook-form';
import clsx from 'clsx'

interface FormInputProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  placeholder?: string;
  type?: 'text' | 'number' | 'email' | 'password';
  unit?: string; // for metrics (e.g., "km", "bpm", "min/km")
  helperText?: string;
  optional?: boolean
  rules?: RegisterOptions<T, Path<T>> // Validation rules to pass from the parent
}

export const FormInput = <T extends FieldValues>({
  name,
  control,
  label,
  placeholder,
  type = 'text',
  unit,
  helperText,
  optional = false,
  rules,
}: FormInputProps<T>) => {
  const {
    field,
    fieldState: { error, isTouched },
  } = useController({ name, control, rules })

  const isSuccess = isTouched && !error && field.value

  return (
    <div className="flex flex-col gap-1.5 w-full">

      {/* Label row */}
      <div className="flex items-center justify-between">
        <label
          htmlFor={name}
          className="text-sm font-medium text-zinc-300"
        >
          {label}
        </label>
        {optional && (
          <span className="text-xs text-zinc-600">optional</span>
        )}
      </div>

      {/* Input wrapper */}
      <div className="relative flex items-center">
        <input
          {...field}
          id={name}
          type={type}
          placeholder={placeholder}
          required={!optional}
          // valueAsNumber for number inputs so RHF gets a number not a string
          onChange={(e) => {
            field.onChange(
              type === 'number' ? e.target.valueAsNumber : e.target.value
            )
          }}
          className={clsx(
            // base
            'w-full rounded-xl bg-zinc-900 px-4 py-3 text-sm text-white',
            'placeholder:text-zinc-600 border outline-none',
            'transition-all duration-200',
            // right padding when unit badge is present
            unit && 'pr-14',
            // border states — only one applies at a time
            error && 'border-red-500/70 focus:border-red-500 focus:ring-2 focus:ring-red-500/20',
            isSuccess && !error && 'border-green-500/50 focus:border-green-500 focus:ring-2 focus:ring-green-500/20',
            !error && !isSuccess && 'border-zinc-800 hover:border-zinc-700 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20',
          )}
        />

        {/* Unit badge */}
        {unit && (
          <span className="absolute right-4 text-xs font-medium text-zinc-500 pointer-events-none select-none">
            {unit}
          </span>
        )}

        {/* Inline status icon */}
        {(error || isSuccess) && (
          <span className={clsx(
            'absolute text-sm pointer-events-none',
            unit ? 'right-10' : 'right-4',
          )}>
            {error ? '⚠' : '✓'}
          </span>
        )}
      </div>

      {/* Helper / error */}
      {error ? (
        <span className="text-xs text-red-400">↳ {error.message}</span>
      ) : helperText ? (
        <span className="text-xs text-zinc-600">{helperText}</span>
      ) : null}

    </div>
  )
}