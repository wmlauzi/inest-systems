import { ArrowRight } from 'lucide-react'
import { useEffect } from 'react'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Container from '../components/ui/Container.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import '../styles/services.css'

const serviceAreas = [
  {
    number: '01',
    title: 'Software & Web Development',
    description:
      'We design and develop professional websites, web applications and custom software that help businesses operate and grow.',
    path: '/services/software-web-development',
    capabilities: [
      'Business & Corporate Websites',
      'E-commerce Platforms',
      'Custom Web Applications',
      'Business Management Systems',
      'Website Maintenance & Optimisation',
    ],
  },
  {
    number: '02',
    title: 'IT Services & Support',
    description:
      'We help businesses maintain reliable technology infrastructure through practical IT support and technical services.',
    path: '/services/it-services-support',
    capabilities: [
      'Computer Troubleshooting',
      'Office IT Setup',
      'Networking & Wi-Fi',
      'Business Email Setup',
      'Basic Cybersecurity',
      'Technical Support & Maintenance',
    ],
  },
  {
    number: '03',
    title: 'Digital Products & Innovation',
    description:
      'We explore and develop practical digital products, automation tools and industry-specific software solutions.',
    path: '/services/digital-products-innovation',
    capabilities: [
      'Business Automation Tools',
      'SaaS Platforms',
      'Proprietary Software Development',
      'Industry-Specific Digital Solutions',
      'Research & Development',
    ],
  },
]

const engagementModels = [
  {
    title: 'Fixed-Scope Projects',
    description:
      'Ideal for corporate websites, office IT setups, and well-defined custom software builds with clear milestones.',
  },
  {
    title: 'Ongoing Maintenance & Support',
    description:
      'Monthly technical retainers for website updates, security patching, backups, and day-to-day IT helpdesk.',
  },
  {
    title: 'Dedicated Product Partnership',
    description:
      'Iterative software engineering and R&D for organisations building long-term digital platforms.',
  },
]

function ServiceArea({ number, title, description, path, capabilities }) {
  const headingId = `service-${number}-title`

  return (
    <Card
      as="article"
      className="services-service"
      tone="muted"
      aria-labelledby={headingId}
    >
      <div className="services-service__copy">
        <p className="services-service__eyebrow">{number} · Core Service</p>
        <h2 id={headingId}>{title}</h2>
        <p className="services-service__description">{description}</p>
        <Button
          className="services-service__link"
          to={path}
          variant="text"
        >
          View Service Details
          <ArrowRight aria-hidden="true" size={18} />
        </Button>
      </div>
      <ul className="services-capabilities">
        {capabilities.map((capability, index) => (
          <li
            className={
              capabilities.length % 2 !== 0 &&
              index === capabilities.length - 1
                ? 'services-capability services-capability--wide'
                : 'services-capability'
            }
            key={capability}
          >
            {capability}
          </li>
        ))}
      </ul>
    </Card>
  )
}

function ServicesPage() {
  useEffect(() => {
    const description = document.querySelector('meta[name="description"]')
    const previousDescription = description?.getAttribute('content')

    document.title = 'Services — iNest Systems'
    description?.setAttribute(
      'content',
      'Explore iNest Systems services in software and web development, IT support, and digital products and innovation.',
    )

    return () => {
      if (description && previousDescription !== null) {
        description.setAttribute('content', previousDescription)
      }
    }
  }, [])

  return (
    <main id="main-content" className="services-page" tabIndex="-1">
      <section className="services-hero" aria-labelledby="services-title">
        <Container className="services-hero__content">
          <p className="services-hero__eyebrow">Services Overview</p>
          <h1 id="services-title">
            End-to-end software development, IT support, and digital product
            engineering.
          </h1>
          <p className="services-hero__description">
            Each service area is structured so you can engage iNest Systems for
            a single focused project or a long-term technology partnership.
          </p>
        </Container>
      </section>

      <section
        className="services-section"
        aria-label="Our core service areas"
      >
        <Container className="services-section__content">
          {serviceAreas.map((service) => (
            <ServiceArea key={service.number} {...service} />
          ))}
        </Container>
      </section>

      <section
        className="services-engagement"
        aria-labelledby="engagement-title"
      >
        <Container className="services-engagement__content">
          <SectionHeading
            heading="Flexible engagement models"
            headingId="engagement-title"
          />
          <div className="services-engagement__grid">
            {engagementModels.map(({ title, description }) => (
              <Card
                as="article"
                className="services-engagement-card"
                key={title}
              >
                <h3>{title}</h3>
                <p>{description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </main>
  )
}

export default ServicesPage
