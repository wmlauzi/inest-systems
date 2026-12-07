import FormField from './FormField.jsx'

function Select({
  id,
  label,
  hint,
  error,
  required = false,
  className = '',
  children,
  ...props
}) {
  return (
    <FormField
      id={id}
      label={label}
      hint={hint}
      error={error}
      required={required}
    >
      <select
        className={`form-control ${className}`.trim()}
        id={id}
        required={required}
        {...props}
      >
        {children}
      </select>
    </FormField>
  )
}

export default Select
