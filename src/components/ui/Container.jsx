function Container({ as: Element = 'div', children, className = '', ...props }) {
  return (
    <Element className={`container ${className}`.trim()} {...props}>
      {children}
    </Element>
  )
}

export default Container
