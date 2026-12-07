import {
  BriefcaseBusiness,
  Building2,
  GraduationCap,
  Handshake,
  Laptop,
  Network,
} from 'lucide-react'
import { useEffect } from 'react'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Container from '../components/ui/Container.jsx'
import '../styles/solutions.css'

const sectorSolutions = [
  {
    Icon: Building2,
    category: 'Business Digitalisation',
    sector: 'SMEs & Growing Businesses',
    challenge:
      'Sales, stock, customer details, and everyday administration can be spread across paper or separate tools.',
    approach:
      'Review how work is handled and combine an appropriate online presence, digital records, and business systems.',
    benefit:
      'A more organised view of daily operations and a clearer foundation for serving customers.',
  },
  {
    Icon: Laptop,
    category: 'Websites & Digital Presence',
    sector: 'Startups & Entrepreneurs',
    challenge:
      'A new venture needs a credible way to explain its offer while testing whether it meets user needs.',
    approach:
      'Plan a responsive website or landing page and, where useful, a prototype for the core digital service.',
    benefit:
      'A clear digital touchpoint to support customer discovery and early feedback.',
  },
  {
    Icon: Network,
    category: 'Workflow Automation & Digital Systems',
    sector: 'Corporate Organisations',
    challenge:
      'Disconnected workflows and repeated manual hand-offs can create extra administration and duplicated records.',
    approach:
      'Explore custom portals, system integration, and workflow automation alongside the tools already in use.',
    benefit:
      'More consistent information flow and less repetitive manual work.',
  },
  {
    Icon: GraduationCap,
    category: 'IT Infrastructure & Connectivity',
    sector: 'Schools & Educational Institutions',
    challenge:
      'Staff and learners need access to shared digital tools across classrooms, offices, and campus spaces.',
    approach:
      'Plan network and Wi-Fi setup alongside the websites, administration systems, and support the institution needs.',
    benefit:
      'Better access to learning and administration tools, with more coordinated day-to-day operations.',
  },
  {
    Icon: Handshake,
    category: 'Business IT Support & Security',
    sector: 'NGOs & Development Organisations',
    challenge:
      'Distributed teams rely on dependable communication and careful handling of programme information.',
    approach:
      'Combine business email, basic cybersecurity guidance, routine maintenance, and practical technical support.',
    benefit:
      'Support for secure communication and fewer avoidable interruptions to everyday work.',
  },
  {
    Icon: BriefcaseBusiness,
    category: 'Digital Products & Innovation',
    sector: 'Agribusinesses & Professionals',
    challenge:
      'Sector-specific recordkeeping and client workflows may not fit generic, off-the-shelf tools.',
    approach:
      'Research user needs and prototype a tailored records workflow, booking portal, or SaaS concept before planning wider development.',
    benefit:
      'A way to assess whether a digital product fits real working needs before investing in a larger build.',
  },
]

function SolutionCard({ Icon, category, sector, challenge, approach, benefit }) {
  return (
    <Card
      as="article"
      className="solutions-card"
      tone="muted"
      aria-label={`${sector}: ${category}`}
    >
      <Icon className="solutions-card__icon" aria-hidden="true" size={24} />
      <p className="solutions-card__category">{category}</p>
      <h2>{sector}</h2>
      <dl className="solutions-card__details">
        <div>
          <dt>Challenge</dt>
          <dd>{challenge}</dd>
        </div>
        <div>
          <dt>How we help</dt>
          <dd>{approach}</dd>
        </div>
        <div>
          <dt>Potential benefit</dt>
          <dd>{benefit}</dd>
        </div>
      </dl>
    </Card>
  )
}

function SolutionsPage() {
  useEffect(() => {
    const description = document.querySelector('meta[name="description"]')
    const previousDescription = description?.getAttribute('content')

    document.title = 'Solutions — iNest Systems'
    description?.setAttribute(
      'content',
      'Explore practical iNest Systems solutions for business digitalisation, digital presence, workflow automation, IT infrastructure, business support, and digital product innovation.',
    )

    return () => {
      if (description && previousDescription !== null) {
        description.setAttribute('content', previousDescription)
      }
    }
  }, [])

  return (
    <main id="main-content" className="solutions-page" tabIndex="-1">
      <section className="solutions-hero" aria-labelledby="solutions-title">
        <Container className="solutions-hero__content">
          <p className="solutions-hero__eyebrow">
            Industry &amp; Business Solutions
          </p>
          <h1 id="solutions-title">
            Practical technology tailored to how your sector operates.
          </h1>
          <p>
            Different organisations face different operational bottlenecks. We
            combine custom software, web platforms, and IT infrastructure to
            match your sector&apos;s realities.
          </p>
        </Container>
      </section>

      <section
        className="solutions-sector"
        aria-label="Solutions for different sectors"
      >
        <Container className="solutions-sector__grid">
          {sectorSolutions.map((solution) => (
            <SolutionCard key={solution.sector} {...solution} />
          ))}
        </Container>
      </section>

      <section className="solutions-cta" aria-labelledby="solutions-cta-title">
        <Container className="solutions-cta__content">
          <h2 id="solutions-cta-title">
            Need a solution tailored to your sector?
          </h2>
          <p>
            Share your workflow challenges to discuss a practical approach for
            your organisation.
          </p>
          <Button to="/contact">Let&apos;s Talk About Your Project</Button>
        </Container>
      </section>
    </main>
  )
}

export default SolutionsPage
