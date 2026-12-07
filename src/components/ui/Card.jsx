import { Link } from 'react-router-dom'

function Card({
  children,
  as: Element = 'article',
  className = '',
  tone = 'surface',
  to,
  href,
  ...props
}) {
  const classes = `card card--${tone}${to || href ? ' card--interactive' : ''} ${className}`.trim()

  if (to) {
    return (
      <Link className={classes} to={to} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a className={classes} href={href} {...props}>
        {children}
      </a>
    )
  }

  return (
    <Element className={classes} {...props}>
      {children}
    </Element>
  )
}

export default Card
