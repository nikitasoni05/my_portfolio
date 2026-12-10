interface SectionHeadingProps {
  eyebrow: string
  title: string
  emphasis: string
  description?: string
  level?: 'h1' | 'h2'
}

function SectionHeading({
  eyebrow,
  title,
  emphasis,
  description,
  level = 'h2',
}: SectionHeadingProps) {
  const Heading = level

  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">{eyebrow} <span>✳</span></span>
        <Heading>{title} <em>{emphasis}</em></Heading>
      </div>
      {description && <p>{description}</p>}
    </div>
  )
}

export default SectionHeading