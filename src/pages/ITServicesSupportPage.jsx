import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Container from '../components/ui/Container.jsx'
import '../styles/it-services-support.css'

const serviceAreas = [
  {
    title: 'Computer Troubleshooting',
    description:
      'Diagnosis and resolution of workstation hardware, operating system, and software issues to help teams get back to their work.',
  },
  {
    title: 'Office IT Setup',
    description:
      'Setup and configuration for workstations, printers, peripherals, and other technology used in a shared office.',
  },
  {
    title: 'Networking & Wi-Fi',
    description:
      'Installation and configuration of office LANs, Wi-Fi networks, and routers to connect team devices and resources.',
  },
  {
    title: 'Business Email Setup',
    description:
      'Business email account setup, domain and DNS configuration, and support when moving a team to a new email service.',
  },
  {
    title: 'Basic Cybersecurity',
    description:
      'Practical guidance and setup for endpoint protection, password practices, account access controls, and backup routines.',
  },
  {
    title: 'Technical Support & Maintenance',
    description:
      'Ongoing remote or on-site technical support and routine maintenance to help reduce interruptions and keep everyday work moving.',
  },
]

function ITServicesSupportPage() {
  useEffect(() => {
    const description = document.querySelector('meta[name="description"]')
    const previousDescription = description?.getAttribute('content')

    document.title = 'IT Services & Support — iNest Systems'
    description?.setAttribute(
      'content',
      'Explore iNest Systems IT services and support, including computer troubleshooting, office IT setup, networking, business email, basic cybersecurity, and ongoing maintenance.',
    )

    return () => {
      if (description && previousDescription !== null) {
        description.setAttribute('content', previousDescription)
      }
    }
  }, [])

  return (
    <main id="main-content" className="it-support-page" tabIndex="-1">
      <section className="it-support-hero" aria-labelledby="it-support-title">
        <Container className="it-support-hero__content">
          <nav className="it-support-breadcrumb" aria-label="Breadcrumb">
            <Link to="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">IT Services &amp; Support</span>
          </nav>
          <h1 id="it-support-title">
            Dependable IT infrastructure and hands-on technical support for
            daily operations.
          </h1>
          <p>
            We help businesses maintain reliable technology infrastructure
            through practical IT support, office networking, and proactive
            maintenance.
          </p>
        </Container>
      </section>

      <section
        className="it-support-services"
        aria-label="IT services and support"
      >
        <Container className="it-support-services__grid">
          {serviceAreas.map(({ title, description }) => (
            <Card
              as="article"
              className="it-support-service"
              key={title}
              tone="muted"
            >
              <h2>{title}</h2>
              <p>{description}</p>
            </Card>
          ))}
        </Container>
      </section>

      <section className="it-support-cta" aria-labelledby="it-support-cta-title">
        <Container className="it-support-cta__content">
          <h2 id="it-support-cta-title">
            Need reliable IT support for your office?
          </h2>
          <Button to="/contact">Request IT Support</Button>
        </Container>
      </section>
    </main>
  )
}

export default ITServicesSupportPage
