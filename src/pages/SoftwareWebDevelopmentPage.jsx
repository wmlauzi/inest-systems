import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Container from '../components/ui/Container.jsx'
import '../styles/software-web-development.css'

const deliverables = [
  {
    title: 'Business & Corporate Websites',
    description:
      'Multi-page, responsive websites, portfolios and landing pages structured to communicate your services clearly and generate client inquiries.',
  },
  {
    title: 'E-commerce Platforms',
    description:
      'Online storefronts with product catalogues, order tracking, and local or international payment integrations.',
  },
  {
    title: 'Custom Web Applications',
    description:
      'Browser-based portals and operational tools tailored to workflows that off-the-shelf software cannot fit.',
  },
  {
    title: 'Business Management Systems',
    description:
      'Centralised dashboards for inventory, client records, invoicing, and internal reporting.',
  },
  {
    title: 'Website Maintenance & Optimisation',
    description:
      'Ongoing performance tuning, uptime monitoring, security updates, and content enhancements after launch.',
    wide: true,
  },
]

function SoftwareWebDevelopmentPage() {
  useEffect(() => {
    const description = document.querySelector('meta[name="description"]')
    const previousDescription = description?.getAttribute('content')

    document.title = 'Software & Web Development — iNest Systems'
    description?.setAttribute(
      'content',
      'Explore iNest Systems software and web development services, from business websites and ecommerce platforms to custom web applications and ongoing website maintenance.',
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
      className="software-web-page"
      tabIndex="-1"
    >
      <section
        className="software-web-hero"
        aria-labelledby="software-web-title"
      >
        <Container className="software-web-hero__content">
          <nav className="software-web-breadcrumb" aria-label="Breadcrumb">
            <Link to="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Software &amp; Web Development</span>
          </nav>
          <h1 id="software-web-title">
            Websites, web applications, and custom software built for real
            business operations.
          </h1>
          <p>
            We design and develop professional digital platforms that
            strengthen credibility, serve customers online, and streamline
            internal workflows.
          </p>
        </Container>
      </section>

      <section
        className="software-web-deliverables"
        aria-label="Software and web development services"
      >
        <Container className="software-web-deliverables__grid">
          {deliverables.map(({ title, description, wide }) => (
            <Card
              as="article"
              className={`software-web-deliverable${wide ? ' software-web-deliverable--wide' : ''}`}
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
        className="software-web-cta"
        aria-labelledby="software-web-cta-title"
      >
        <Container className="software-web-cta__content">
          <h2 id="software-web-cta-title">
            Planning a website or custom software build?
          </h2>
          <p>
            Tell us what your organisation needs and we can discuss a suitable
            project scope.
          </p>
          <Button to="/contact">Start a Project</Button>
        </Container>
      </section>
    </main>
  )
}

export default SoftwareWebDevelopmentPage
