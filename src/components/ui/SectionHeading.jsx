function SectionHeading({
  eyebrow,
  heading,
  headingId,
  description,
  align = 'left',
  className = '',
}) {
  return (
    <div
      className={`section-heading section-heading--${align} ${className}`.trim()}
    >
      {eyebrow && <p className="section-heading__eyebrow">{eyebrow}</p>}
      <h2 id={headingId}>{heading}</h2>
      {description && <p className="section-heading__description">{description}</p>}
    </div>
  )
}

export default SectionHeading
