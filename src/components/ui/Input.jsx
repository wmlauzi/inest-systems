import FormField from './FormField.jsx'

function Input({
  id,
  label,
  hint,
  error,
  required = false,
  type = 'text',
  className = '',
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
      <input
        className={`form-control ${className}`.trim()}
        id={id}
        type={type}
        required={required}
        {...props}
      />
    </FormField>
  )
}

export default Input
