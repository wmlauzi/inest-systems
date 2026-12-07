import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Container from '../components/ui/Container.jsx'
import '../styles/digital-products-innovation.css'

const capabilities = [
  {
    title: 'Business Process Automation',
    description:
      'We help identify repetitive tasks, manual data entry, and disconnected spreadsheets that may be improved with tailored workflows and automation.',
  },
  {
    title: 'Custom Digital Products & SaaS Development',
    description:
      'We can explore product ideas through discovery, prototyping, and iterative software development, shaped around a defined user and operational need.',
  },
  {
    title: 'Industry-Specific Software Solutions',
    description:
      'We explore digital tools suited to distinct sector workflows, including those in education, NGOs, commercial services, and trade.',
  },
  {
    title: 'Digital Transformation & Systems Integration',
    description:
      'We help teams review existing tools and manual hand-offs, then plan practical ways to connect systems and improve how information moves across operations.',
  },
  {
    title: 'Research, Prototyping & Innovation',
    description:
      'Research and prototypes can test technical feasibility, validate architecture, and help determine whether an idea is ready for further development.',
    wide: true,
  },
]

function DigitalProductsInnovationPage() {
  useEffect(() => {
    const description = document.querySelector('meta[name="description"]')
    const previousDescription = description?.getAttribute('content')

    document.title = 'Digital Products & Innovation — iNest Systems'
    description?.setAttribute(
      'content',
      'Explore iNest Systems digital product and innovation work, including business process automation, custom software and SaaS development, industry-specific tools, systems integration, and prototyping.',
    )

    return () => {
      if (description && previousDescription !== null) {
        description.setAttribute('content', previousDescription)
      }
    }
  }, [])

  return (
    <main
      id="main-content"
      className="digital-products-page"
      tabIndex="-1"
    >
      <section
        className="digital-products-hero"
        aria-labelledby="digital-products-title"
      >
        <Container className="digital-products-hero__content">
          <nav className="digital-products-breadcrumb" aria-label="Breadcrumb">
            <Link to="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">
              Digital Products &amp; Innovation
            </span>
          </nav>
          <h1 id="digital-products-title">
            Practical digital products, automation tools, and proprietary
            software engineering.
          </h1>
          <p>
            We work with organisations to identify operational opportunities,
            explore digital product ideas, and develop practical software and
            automation that can improve day-to-day operations.
          </p>
        </Container>
      </section>

      <section
        className="digital-products-capabilities"
        aria-label="Digital products and innovation capabilities"
      >
        <Container className="digital-products-capabilities__grid">
          {capabilities.map(({ title, description, wide }) => (
            <Card
              as="article"
              className={`digital-products-capability${wide ? ' digital-products-capability--wide' : ''}`}
              key={title}
              tone="muted"
            >
              <h2>{title}</h2>
              <p>{description}</p>
            </Card>
          ))}
        </Container>
      </section>

      <section
        className="digital-products-cta"
        aria-labelledby="digital-products-cta-title"
      >
        <Container className="digital-products-cta__content">
          <h2 id="digital-products-cta-title">
            Exploring a digital product or automation initiative?
          </h2>
          <Button to="/contact">Discuss Your Idea</Button>
        </Container>
      </section>
    </main>
  )
}

export default DigitalProductsInnovationPage
