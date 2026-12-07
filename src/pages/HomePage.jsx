import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Check,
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
import { Link } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Container from '../components/ui/Container.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import '../styles/home.css'

const services = [
  {
    number: '01',
    Icon: Code2,
    title: 'Software & Web Development',
    description:
      'We design and develop professional websites, web applications and custom software that help businesses operate and grow.',
    items: [
      'Business and corporate websites',
      'E-commerce platforms',
      'Custom web applications',
      'Business management systems',
      'Website maintenance and optimisation',
    ],
    link: '/services/software-web-development',
  },
  {
    number: '02',
    Icon: Router,
    title: 'IT Services & Support',
    description:
      'We help businesses maintain reliable technology infrastructure through practical IT support and technical services.',
    items: [
      'Computer troubleshooting',
      'Office IT setup',
      'Networking and Wi-Fi',
      'Business email setup',
      'Basic cybersecurity',
      'Technical support and maintenance',
    ],
    link: '/services/it-services-support',
  },
  {
    number: '03',
    Icon: Workflow,
    title: 'Digital Products & Innovation',
    description:
      'We explore and develop practical digital products, automation tools and industry-specific software solutions.',
    items: [
      'Business automation tools',
      'SaaS platforms',
      'Proprietary software development',
      'Industry-specific digital solutions',
      'Research and development',
    ],
    link: '/services/digital-products-innovation',
  },
]

const bottlenecks = [
  { Icon: Laptop, challenge: 'Outdated websites', outcome: 'Modern digital experiences' },
  {
    Icon: Workflow,
    challenge: 'Manual processes',
    outcome: 'Custom digital solutions and automation',
  },
  {
    Icon: Router,
    challenge: 'Unreliable technology',
    outcome: 'Dependable IT support',
  },
  {
    Icon: Network,
    challenge: 'Disconnected operations',
    outcome: 'Integrated business systems',
  },
  {
    Icon: Building2,
    challenge: 'Limited online presence',
    outcome: 'Professional websites and digital platforms',
  },
]

const process = [
  {
    number: 'Stage 01',
    title: 'Discover',
    description: "Understand the client's business, goals and challenges.",
  },
  {
    number: 'Stage 02',
    title: 'Plan',
    description: 'Define the right solution and project scope.',
  },
  {
    number: 'Stage 03',
    title: 'Build',
    description: 'Design, develop and test the solution.',
  },
  {
    number: 'Stage 04',
    title: 'Support',
    description: 'Launch, maintain and improve the solution.',
  },
]

const differentiators = [
  {
    Icon: BriefcaseBusiness,
    title: 'Business-focused solutions',
    description:
      'Every technical decision is anchored to measurable operational needs.',
  },
  {
    Icon: ShieldCheck,
    title: 'Reliable technology and support',
    description:
      'Dependable systems backed by responsive local technical assistance.',
  },
  {
    Icon: Check,
    title: 'Quality-driven development',
    description: 'Clean architecture, thorough testing, and maintainable codebases.',
  },
  {
    Icon: Network,
    title: 'Clear communication',
    description: 'Plain-spoken milestones and transparent progress from day one.',
  },
  {
    Icon: Laptop,
    title: 'Scalable solutions',
    description: 'Built to serve your organisation today and expand as you grow.',
  },
  {
    Icon: Handshake,
    title: 'Long-term technology partnerships',
    description: 'Ongoing maintenance and advisory support beyond initial launch.',
  },
]

const audiences = [
  { Icon: BriefcaseBusiness, label: 'Businesses' },
  { Icon: Handshake, label: 'NGOs' },
  { Icon: GraduationCap, label: 'Educational institutions' },
  { Icon: Building2, label: 'Enterprises' },
]

function ArrowLink({ to, children, className = '' }) {
  return (
    <Link className={`home-arrow-link ${className}`.trim()} to={to}>
      <span>{children}</span>
      <ArrowRight aria-hidden="true" size={18} />
    </Link>
  )
}

function HeroDashboard() {
  return (
    <div
      className="home-dashboard"
      role="img"
      aria-label="Illustrative interface preview for an integrated business platform"
    >
      <div className="home-dashboard__topbar" aria-hidden="true">
        <div className="home-dashboard__dots">
          <span />
          <span />
          <span />
        </div>
        <span className="home-dashboard__address">
          portal.client-operations.mw
        </span>
        <span className="home-dashboard__status">Live System</span>
      </div>

      <div className="home-dashboard__layout" aria-hidden="true">
        <div className="home-dashboard__sidebar">
          <span className="home-dashboard__sidebar-label">Workspace</span>
          <span className="is-selected">Operations</span>
          <span>Client Portal</span>
          <span>IT Infrastructure</span>
          <span>Automation</span>
        </div>

        <div className="home-dashboard__content">
          <div className="home-dashboard__overview">
            <div className="home-dashboard__overview-header">
              <span>System Architecture</span>
              <span className="home-dashboard__active">Active</span>
            </div>
            <p className="home-dashboard__platform-title">
              Integrated Business Platform
            </p>
            <div className="home-dashboard__modules">
              <div>
                <span>Web App</span>
                <strong>Portal</strong>
              </div>
              <div>
                <span>Network</span>
                <strong>Office IT</strong>
              </div>
              <div>
                <span>Workflow</span>
                <strong>Automated</strong>
              </div>
            </div>
          </div>

          <div className="home-dashboard__connection">
            <span className="home-dashboard__connection-icon">
              <Network aria-hidden="true" size={20} />
            </span>
            <span className="home-dashboard__connection-copy">
              <strong>Connected Operations</strong>
              <span>Custom software + dependable support</span>
            </span>
            <Check aria-hidden="true" size={18} />
          </div>
        </div>
      </div>
    </div>
  )
}

function IntroPreview() {
  return (
    <div
      className="home-intro-preview"
      role="img"
      aria-label="Illustrative view of digital platforms, business systems and IT support working together"
    >
      <div className="home-intro-preview__header" aria-hidden="true">
        <span>iNest Systems</span>
        <span>Malawi</span>
      </div>
      <div className="home-intro-preview__body" aria-hidden="true">
        <div className="home-intro-preview__title">
          <span>Technology, connected</span>
          <strong>Practical solutions for everyday work.</strong>
        </div>
        <div className="home-intro-preview__services">
          <div>
            <Code2 aria-hidden="true" size={20} />
            <span>Digital platforms</span>
          </div>
          <div>
            <Network aria-hidden="true" size={20} />
            <span>Business systems</span>
          </div>
          <div>
            <Router aria-hidden="true" size={20} />
            <span>IT support</span>
          </div>
        </div>
        <div className="home-intro-preview__footer">
          <span>Software</span>
          <span>Web</span>
          <span>IT</span>
          <span className="home-intro-preview__check">
            <Check aria-hidden="true" size={15} />
          </span>
        </div>
      </div>
    </div>
  )
}

function ProjectInterfacePreview() {
  return (
    <div className="home-project-preview" aria-hidden="true">
      <div className="home-project-preview__top">
        <span>KESO Services</span>
        <span>Corporate Web Platform</span>
      </div>
      <div className="home-project-preview__panels">
        <div>
          <span>Service Directory</span>
          <strong>Structured Client Portal</strong>
        </div>
        <span className="home-project-preview__badge">Mobile Ready</span>
      </div>
    </div>
  )
}

function NetworkPreview() {
  return (
    <div
      className="home-network-preview"
      role="img"
      aria-label="Illustrative office technology preview showing a router, connected workstations and endpoint security"
    >
      <div className="home-network-preview__header" aria-hidden="true">
        <span>Office technology</span>
        <span>
          <Check aria-hidden="true" size={14} />
          Connected
        </span>
      </div>
      <div className="home-network-preview__nodes" aria-hidden="true">
        <div>
          <Router aria-hidden="true" size={22} />
          <span>Router</span>
          <small>Office Wi-Fi</small>
        </div>
        <div>
          <Network aria-hidden="true" size={22} />
          <span>Workstations</span>
          <small>Business network</small>
        </div>
        <div>
          <ShieldCheck aria-hidden="true" size={22} />
          <span>Devices</span>
          <small>Endpoint security</small>
        </div>
      </div>
      <div className="home-network-preview__line" aria-hidden="true" />
    </div>
  )
}

function HomePage() {
  useEffect(() => {
    document.title = 'iNest Systems — Technology that works for your business.'
  }, [])

  return (
    <main id="main-content" className="home-page" tabIndex="-1">
      <section
        className="home-hero"
        aria-labelledby="home-title"
      >
        <Container className="home-hero__grid">
          <div className="home-hero__copy">
            <p className="home-hero__eyebrow">
              <span aria-hidden="true" />
              Software Development &amp; Digital Technology · Malawi
            </p>
            <h1 id="home-title">Technology that works for your business.</h1>
            <p className="home-hero__lead">
              We build digital solutions that move businesses forward.
            </p>
            <p className="home-hero__description">
              Software development, web solutions and reliable IT services for
              businesses ready to grow.
            </p>
            <div className="home-hero__actions">
              <Button to="/contact">Start a Project</Button>
              <Button to="/services" variant="secondary">
                Explore Our Services
              </Button>
            </div>
          </div>
          <HeroDashboard />
        </Container>
      </section>

      <section
        className="home-section home-about"
        aria-labelledby="home-about-title"
      >
        <Container className="home-about__grid">
          <div className="home-about__copy">
            <SectionHeading
              eyebrow="About iNest Systems"
              heading="Your technology partner for business growth."
              headingId="home-about-title"
              description="At iNest Systems, we help businesses and organisations use technology more effectively. From custom software and websites to dependable IT support, we create practical solutions that simplify operations, improve efficiency and support growth."
            />
            <ArrowLink to="/about">Learn More About Us</ArrowLink>
          </div>
          <IntroPreview />
        </Container>
      </section>

      <section
        className="home-section home-services"
        aria-labelledby="home-services-title"
      >
        <Container className="home-section__content">
          <SectionHeading
            eyebrow="Core Services"
            heading="Technology solutions built around your business."
            headingId="home-services-title"
          />
          <div className="home-services__grid">
            {services.map(({ number, Icon, title, description, items, link }) => (
              <Card
                as="article"
                className="home-service-card"
                key={number}
              >
                <div className="home-service-card__content">
                  <div className="home-service-card__topline">
                    <span>{number}</span>
                    <Icon aria-hidden="true" size={24} />
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <ul>
                    {items.map((item) => (
                      <li key={item}>
                        <span aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="home-service-card__footer">
                  <ArrowLink to={link}>Explore {title}</ArrowLink>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section
        className="home-section home-bottlenecks"
        aria-labelledby="home-bottlenecks-title"
      >
        <Container className="home-section__content">
          <SectionHeading
            eyebrow="Solving Real Bottlenecks"
            heading="Technology should make business easier."
            headingId="home-bottlenecks-title"
          />
          <div className="home-bottlenecks__list">
            {bottlenecks.map(({ Icon, challenge, outcome }) => (
              <div className="home-bottlenecks__row" key={challenge}>
                <div className="home-bottlenecks__item home-bottlenecks__item--challenge">
                  <Icon aria-hidden="true" size={20} />
                  <span>{challenge}</span>
                </div>
                <ArrowRight
                  aria-hidden="true"
                  className="home-bottlenecks__arrow"
                  size={20}
                />
                <div className="home-bottlenecks__item home-bottlenecks__item--outcome">
                  <Check aria-hidden="true" size={18} />
                  <span>{outcome}</span>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section
        className="home-section home-work"
        aria-labelledby="home-work-title"
      >
        <Container className="home-section__content">
          <div className="home-work__heading">
            <SectionHeading
              eyebrow="Featured Work"
              heading="Turning ideas into digital solutions."
              headingId="home-work-title"
            />
            <ArrowLink to="/work">View All Projects</ArrowLink>
          </div>

          <div className="home-work__grid">
            <Card as="article" className="home-project-card">
              <ProjectInterfacePreview />
              <div className="home-project-card__body">
                <div className="home-project-card__copy">
                  <p className="home-project-card__eyebrow">
                    Corporate Website · Malawi
                  </p>
                  <h3>KESO Services</h3>
                  <p>
                    A modern corporate website designed to present KESO
                    Services clearly, streamline client inquiries, and
                    establish a credible digital presence.
                  </p>
                  <div className="home-project-card__tags">
                    <span>Responsive Web</span>
                    <span>Web Platform</span>
                    <span>Inquiry Workflow</span>
                  </div>
                </div>
                <div className="home-project-card__footer">
                  <ArrowLink to="/work/keso-services">View Project</ArrowLink>
                </div>
              </div>
            </Card>

            <Card as="article" className="home-project-card">
              <NetworkPreview />
              <div className="home-project-card__body">
                <div className="home-project-card__copy">
                  <p className="home-project-card__eyebrow">
                    Business Systems &amp; IT Infrastructure
                  </p>
                  <h3>Operations Portal &amp; Office Infrastructure</h3>
                  <p>
                    Custom internal workflow application paired with reliable
                    office Wi-Fi, business email, and endpoint security for a
                    growing multi-team organisation.
                  </p>
                  <div className="home-project-card__tags">
                    <span>Custom Web App</span>
                    <span>Networking</span>
                    <span>Business Email</span>
                  </div>
                </div>
                <div className="home-project-card__footer">
                  <ArrowLink to="/work">View Project</ArrowLink>
                </div>
              </div>
            </Card>
          </div>
        </Container>
      </section>

      <section
        className="home-section home-process"
        aria-labelledby="home-process-title"
      >
        <Container className="home-section__content">
          <SectionHeading
            eyebrow="How We Work"
            heading="From idea to implementation."
            headingId="home-process-title"
          />
          <div className="home-process__grid">
            {process.map(({ number, title, description }) => (
              <Card
                as="article"
                className="home-process-card"
                key={number}
                tone="muted"
              >
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section
        className="home-section home-why"
        aria-labelledby="home-why-title"
      >
        <Container className="home-section__content">
          <SectionHeading
            eyebrow="Why iNest Systems"
            heading="A practical approach to technology."
            headingId="home-why-title"
          />
          <div className="home-why__grid">
            {differentiators.map(({ Icon, title, description }) => (
              <Card
                as="article"
                className="home-why-card"
                key={title}
              >
                <Icon aria-hidden="true" size={24} />
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </Card>
            ))}
          </div>
          <div className="home-audiences" aria-labelledby="home-audiences-title">
            <h3 id="home-audiences-title">Who we work with</h3>
            <ul>
              {audiences.map(({ Icon, label }) => (
                <li key={label}>
                  <Icon aria-hidden="true" size={18} />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="home-cta" aria-labelledby="home-cta-title">
        <Container className="home-cta__inner">
          <h2 id="home-cta-title">Have an idea? Let&apos;s make it work.</h2>
          <p>
            Whether you need a new website, custom software or dependable IT
            support, let&apos;s discuss how technology can help your business
            move forward.
          </p>
          <Button to="/contact">Let&apos;s Talk About Your Project</Button>
        </Container>
      </section>
    </main>
  )
}

export default HomePage
