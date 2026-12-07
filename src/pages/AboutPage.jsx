import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Code2,
  GraduationCap,
  Handshake,
  Laptop,
  Network,
  Router,
  ShieldCheck,
  Workflow,
} from 'lucide-react'
import { useEffect } from 'react'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Container from '../components/ui/Container.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import '../styles/about.css'

const companyProfile = [
  { label: 'Based in', value: 'Malawi' },
  { label: 'Reach', value: 'Local & international' },
  { label: 'Core focus', value: 'Software & IT' },
  { label: 'Model', value: 'Long-term partner' },
]

const pillars = [
  {
    Icon: Code2,
    title: 'Client-Focused Software & Web',
    description:
      'Tailored websites, portals, and web applications engineered around your exact business workflows.',
  },
  {
    Icon: Router,
    title: 'IT Services & Technical Support',
    description:
      'Hands-on office IT setup, networking, business email, and troubleshooting that keeps teams productive.',
  },
  {
    Icon: ShieldCheck,
    title: 'Ongoing Maintenance & Support',
    description:
      'Continuous monitoring, updates, and optimisation so your systems stay secure and fast over time.',
  },
  {
    Icon: Network,
    title: 'Proprietary Digital Products',
    description:
      'Research and development of practical SaaS tools and industry-specific software platforms.',
  },
  {
    Icon: Workflow,
    title: 'Business Automation & Custom Solutions',
    description:
      'Replacing repetitive spreadsheets and disconnected manual tasks with integrated, automated digital systems.',
    wide: true,
  },
]

const organisations = [
  { Icon: Building2, label: 'Small & Medium Enterprises' },
  { Icon: BriefcaseBusiness, label: 'Startups & Entrepreneurs' },
  { Icon: Building2, label: 'Corporate Organisations' },
  { Icon: GraduationCap, label: 'Schools & Educational Institutions' },
  { Icon: Handshake, label: 'NGOs & Development Organisations' },
  { Icon: Laptop, label: 'Independent Professionals' },
  { Icon: Network, label: 'Agribusinesses' },
]

function CompanyProfile() {
  return (
    <aside className="about-profile" aria-label="Company profile">
      <p className="about-profile__title">Company Profile</p>
      <dl className="about-profile__grid">
        {companyProfile.map(({ label, value }) => (
          <div className="about-profile__item" key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  )
}

function PurposeDiagram() {
  return (
    <div
      className="about-purpose-visual"
      role="img"
      aria-label="Illustrative diagram connecting software and web development, IT support, and digital products to practical business needs"
    >
      <div className="about-purpose-visual__surface" aria-hidden="true">
        <div className="about-purpose-visual__top">
          <span>iNest Systems</span>
          <span>Practical digital technology</span>
        </div>
        <div className="about-purpose-visual__core">
          <span className="about-purpose-visual__eyebrow">Our focus</span>
          <strong>Technology built around business needs</strong>
        </div>
        <div className="about-purpose-visual__services">
          <div>
            <Code2 aria-hidden="true" size={22} />
            <span>Software &amp; Web</span>
          </div>
          <div>
            <Router aria-hidden="true" size={22} />
            <span>IT Services</span>
          </div>
          <div>
            <Workflow aria-hidden="true" size={22} />
            <span>Digital Products</span>
          </div>
        </div>
        <div className="about-purpose-visual__footer">
          <span>Practical</span>
          <span>Reliable</span>
          <span>Built for growth</span>
        </div>
      </div>
    </div>
  )
}

function AboutPage() {
  useEffect(() => {
    const description = document.querySelector('meta[name="description"]')
    const previousDescription = description?.getAttribute('content')

    document.title = 'About Us — iNest Systems'
    description?.setAttribute(
      'content',
      'Learn about iNest Systems, a Malawi-based technology company delivering practical software, web, IT support and digital product solutions.',
    )

    return () => {
      if (description && previousDescription !== null) {
        description.setAttribute('content', previousDescription)
      }
    }
  }, [])

  return (
    <main id="main-content" className="about-page" tabIndex="-1">
      <section className="about-hero" aria-labelledby="about-title">
        <Container className="about-hero__grid">
          <div className="about-hero__copy">
            <p className="about-hero__eyebrow">About iNest Systems</p>
            <h1 id="about-title">
              A Malawi-based software and digital technology partner built for
              long-term reliability.
            </h1>
            <p className="about-hero__description">
              We partner with businesses, institutions, and organisations to
              design practical software, dependable IT infrastructure, and
              modern digital platforms.
            </p>
          </div>
          <CompanyProfile />
        </Container>
      </section>

      <section className="about-section about-purpose" aria-labelledby="about-purpose-title">
        <Container className="about-purpose__grid">
          <PurposeDiagram />
          <div className="about-purpose__copy">
            <SectionHeading
              eyebrow="Our Purpose"
              heading="Bridging local business realities with modern engineering standards."
              headingId="about-purpose-title"
            />
            <div className="about-purpose__description">
              <p>
                iNest Systems was established to give organisations in Malawi
                access to serious, dependable software engineering and IT
                services—without the disconnect of generic templates or
                short-term fixes.
              </p>
              <p>
                While our roots are firmly in Malawi, our engineering
                practices, security standards, and product architecture are
                built to serve clients both locally and internationally.
              </p>
            </div>
            <div className="about-purpose__values">
              <Card as="article" className="about-value-card" tone="muted">
                <h3>Mission</h3>
                <p>
                  Deliver practical, reliable software and IT systems that
                  simplify operations and support measurable growth.
                </p>
              </Card>
              <Card as="article" className="about-value-card" tone="muted">
                <h3>Vision</h3>
                <p>
                  Be a trusted technology partner in Malawi and across
                  international markets for software and digital innovation.
                </p>
              </Card>
            </div>
          </div>
        </Container>
      </section>

      <section className="about-section about-pillars" aria-labelledby="about-pillars-title">
        <Container className="about-section__content">
          <SectionHeading
            eyebrow="How We Serve Clients"
            heading="Five pillars of our business model."
            headingId="about-pillars-title"
          />
          <div className="about-pillars__grid">
            {pillars.map(({ Icon, title, description, wide }) => (
              <Card
                as="article"
                className={`about-pillar-card${wide ? ' about-pillar-card--wide' : ''}`}
                key={title}
              >
                <Icon aria-hidden="true" size={24} />
                <h3>{title}</h3>
                <p>{description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section
        className="about-section about-organisations"
        aria-labelledby="about-organisations-title"
      >
        <Container className="about-section__content">
          <SectionHeading
            eyebrow="Target Customers"
            heading="Organisations we are built to support."
            headingId="about-organisations-title"
          />
          <div className="about-organisations__grid">
            {organisations.map(({ Icon, label }) => (
              <Card
                as="article"
                className="about-organisation-card"
                key={label}
              >
                <Icon aria-hidden="true" size={20} />
                <span>{label}</span>
              </Card>
            ))}
            <Card
              to="/solutions"
              className="about-organisation-card about-organisation-card--solutions"
              aria-label="Explore Solutions"
            >
              <span>Explore Solutions</span>
              <ArrowRight aria-hidden="true" size={20} />
            </Card>
          </div>
        </Container>
      </section>

      <section className="about-cta" aria-labelledby="about-cta-title">
        <Container className="about-cta__inner">
          <h2 id="about-cta-title">
            Ready to work with a dependable technology partner?
          </h2>
          <p>
            Tell us about your organisation&apos;s goals and we will recommend a
            practical path forward.
          </p>
          <Button to="/contact">Start a Project</Button>
        </Container>
      </section>
    </main>
  )
}

export default AboutPage
