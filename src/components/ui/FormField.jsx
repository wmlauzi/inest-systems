import { cloneElement } from 'react'

function FormField({
  id,
  label,
  hint,
  error,
  required = false,
  children,
}) {
  const descriptionIds = [
    children.props['aria-describedby'],
    hint ? `${id}-hint` : '',
    error ? `${id}-error` : '',
  ]
    .filter(Boolean)
    .join(' ')

  const control = cloneElement(children, {
    'aria-describedby': descriptionIds || undefined,
    'aria-invalid': error ? true : children.props['aria-invalid'],
  })

  return (
    <div className="form-field">
      <label className="form-field__label" htmlFor={id}>
        {label}
        {required && (
          <span aria-hidden="true"> *</span>
        )}
      </label>
      {control}
      {hint && (
        <p className="form-field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {error && (
        <p className="form-field__error" id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export default FormField
