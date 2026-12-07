import { Link } from 'react-router-dom'

const marks = {
  primary: '/assets/inest-mark.svg',
  reversed: '/assets/inest-mark-reversed.svg',
}

function Logo({ variant = 'primary', className = '', onClick }) {
  const resolvedVariant = variant === 'reversed' ? 'reversed' : 'primary'

  return (
    <Link
      className={`brand-lockup brand-lockup--${resolvedVariant} ${className}`.trim()}
      to="/"
      aria-label="iNest Systems home"
      onClick={onClick}
    >
      <img src={marks[resolvedVariant]} alt="" width="40" height="40" />
      <span className="brand-wordmark">
        <span className="brand-name">iNest</span>
        <span className="brand-systems">Systems</span>
      </span>
    </Link>
  )
}

export default Logo
