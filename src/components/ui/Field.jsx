import { useId } from 'react'

// A labelled input or textarea. An error message is linked to the control for screen readers.
export default function Field({ label, error, multiline = false, ...props }) {
  const id = useId()
  const errorId = `${id}-error`
  const Control = multiline ? 'textarea' : 'input'

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      <Control
        id={id}
        rows={multiline ? 4 : undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className="w-full rounded-control border border-control bg-surface px-3.5 py-3 text-base text-ink aria-invalid:border-danger"
        {...props}
      />
      {error && (
        <p id={errorId} className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
