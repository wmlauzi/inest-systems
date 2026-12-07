import FormField from './FormField.jsx'

function Textarea({
  id,
  label,
  hint,
  error,
  required = false,
  rows = 5,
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
      <textarea
        className={`form-control ${className}`.trim()}
        id={id}
        required={required}
        rows={rows}
        {...props}
      />
    </FormField>
  )
}

export default Textarea
