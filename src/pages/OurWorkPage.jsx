import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  Laptop,
  Workflow,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Container from '../components/ui/Container.jsx'
import '../styles/our-work.css'

const filters = [
  { label: 'All Projects', value: 'all' },
  { label: 'Web & Software', value: 'web' },
  { label: 'Digital Products', value: 'products' },
]

const agroProducts = [
  {
    Icon: Workflow,
    name: 'MaizePlan',
    description:
      'A maize farming planning tool that supports practical production decisions with agricultural calculations.',
    capabilities: [
      'Plant population calculations',
      'Seed requirements',
      'Fertiliser requirements',
      'Farm planning calculations',
    ],
    href: 'https://maizeplan.vercel.app',
  },
  {
    Icon: BriefcaseBusiness,
    name: 'FarmMargin',
    description:
      'An agricultural gross margin tool for assessing production costs, revenue, and potential profitability.',
    capabilities: ['Production costs', 'Revenue', 'Gross margin estimates'],
    href: 'https://farmmargin.vercel.app',
  },
]

function ProjectPreview({ Icon, name, description }) {
  return (
    <div
      className="work-project-preview"
      role="img"
      aria-label={`Authentic screenshot not supplied for ${name}. ${description}`}
    >
      <Icon aria-hidden="true" size={32} />
      <p>Project preview</p>
      <strong>{name}</strong>
      <span>Authentic screenshot not supplied</span>
    </div>
  )
}

function KesoProject() {
  return (
    <Card
      as="article"
      className="work-project"
      tone="surface"
      aria-labelledby="keso-project-title"
    >
      <ProjectPreview
        Icon={Laptop}
        name="KESO Services"
        description="Client website development project."
      />
      <div className="work-project__body">
        <div className="work-project__copy">
          <p className="work-project__category">Website Design &amp; Development</p>
          <h2 id="keso-project-title">KESO Services</h2>
          <p>
            A website development project for KESO Services, creating a
            professional digital presence that communicates its services and
            supports client inquiries.
          </p>
          <ul className="work-project__capabilities">
            <li>Responsive business website</li>
            <li>Clear service presentation</li>
            <li>Client inquiry pathway</li>
          </ul>
        </div>
        <div className="work-project__actions">
          <Button
            href="https://kesoservices.vercel.app"
            variant="secondary"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit the KESO Services website (opens in a new tab)"
          >
            Visit Website
            <ArrowUpRight aria-hidden="true" size={16} />
          </Button>
          <Button
            to="/work/keso-services"
            variant="text"
            className="work-project__case-link"
          >
            View Case Study
            <ArrowRight aria-hidden="true" size={16} />
          </Button>
        </div>
      </div>
    </Card>
  )
}

function AgroProject() {
  return (
    <Card
      as="article"
      className="work-project"
      tone="surface"
      aria-labelledby="agro-project-title"
    >
      <ProjectPreview
        Icon={Building2}
        name="iNest Agro"
        description="Website and digital ecosystem developed for an independent agritech company."
      />
      <div className="work-project__body">
        <div className="work-project__copy">
          <p className="work-project__category">
            Website Development &amp; Digital Platforms
          </p>
          <h2 id="agro-project-title">iNest Agro</h2>
          <p>
            iNest Agro is an independent agritech company. iNest Systems
            developed its website and digital ecosystem to introduce the
            company, communicate its agricultural technology focus, and present
            its products.
          </p>
          <p className="work-project__ownership">
            Independent company · Website and digital products developed by
            iNest Systems
          </p>
        </div>
        <div className="work-project__actions">
          <Button
            href="https://inestagro.vercel.app"
            variant="secondary"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit the iNest Agro website (opens in a new tab)"
          >
            Visit Website
            <ArrowUpRight aria-hidden="true" size={16} />
          </Button>
        </div>
      </div>
    </Card>
  )
}

function AgroProductCard({ Icon, name, description, capabilities, href }) {
  return (
    <Card as="article" className="work-product" tone="surface">
      <div
        className="work-product__preview"
        role="img"
        aria-label={`Authentic screenshot not supplied for ${name}, an iNest Agro product`}
      >
        <Icon aria-hidden="true" size={28} />
        <span>Product preview</span>
        <strong>{name}</strong>
        <span>Authentic screenshot not supplied</span>
      </div>
      <div className="work-product__body">
        <p className="work-product__ownership">An iNest Agro product</p>
        <h3>{name}</h3>
        <p>{description}</p>
        <ul className="work-product__capabilities">
          {capabilities.map((capability) => (
            <li key={capability}>{capability}</li>
          ))}
        </ul>
        <Button
          href={href}
          variant="text"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${name} (opens in a new tab)`}
        >
          Visit {name}
          <ArrowUpRight aria-hidden="true" size={16} />
        </Button>
      </div>
    </Card>
  )
}

function OurWorkPage() {
  const [activeFilter, setActiveFilter] = useState('all')
  const showKeso = activeFilter !== 'products'
  const showProducts = activeFilter !== 'web'

  useEffect(() => {
    const description = document.querySelector('meta[name="description"]')
    const previousDescription = description?.getAttribute('content')

    document.title = 'Our Work — iNest Systems'
    description?.setAttribute(
      'content',
      'Explore websites and practical digital products developed by iNest Systems, including projects for KESO Services and independent agritech company iNest Agro.',
    )

    return () => {
      if (description && previousDescription !== null) {
        description.setAttribute('content', previousDescription)
      }
    }
  }, [])

  return (
    <main id="main-content" className="work-page" tabIndex="-1">
      <section className="work-hero" aria-labelledby="work-title">
        <Container className="work-hero__content">
          <p className="work-hero__eyebrow">Our Work</p>
          <h1 id="work-title">Selected projects and digital solutions.</h1>
          <p>
            Each engagement is built around real business requirements,
            combining thoughtful design and practical engineering to support
            the way organisations work.
          </p>
        </Container>
      </section>

      <section className="work-portfolio" aria-label="Featured projects">
        <Container className="work-portfolio__content">
          <div
            className="work-filters"
            role="group"
            aria-label="Filter projects by category"
          >
            {filters.map(({ label, value }) => (
              <button
                aria-pressed={activeFilter === value}
                className={`work-filter${activeFilter === value ? ' is-active' : ''}`}
                key={value}
                onClick={() => setActiveFilter(value)}
                type="button"
              >
                {label}
              </button>
            ))}
          </div>

          <div className="work-projects__grid" aria-live="polite">
            {showKeso && <KesoProject />}
            <AgroProject />
          </div>

          {showProducts && (
            <section
              className="work-products"
              aria-labelledby="work-products-title"
            >
              <div className="work-products__heading">
                <p className="work-products__eyebrow">
                  Part of the iNest Agro showcase
                </p>
                <h2 id="work-products-title">
                  Digital Products Developed for iNest Agro
                </h2>
                <p>
                  iNest Systems developed these practical tools for iNest Agro.
                  They are operated under iNest Agro, an independent agritech
                  company, and are not iNest Systems products.
                </p>
              </div>
              <div className="work-products__grid">
                {agroProducts.map((product) => (
                  <AgroProductCard key={product.name} {...product} />
                ))}
              </div>
            </section>
          )}
        </Container>
      </section>

      <section className="work-cta" aria-labelledby="work-cta-title">
        <Container className="work-cta__content">
          <h2 id="work-cta-title">Have a Project in Mind?</h2>
          <p>
            Whether you need a business website, a digital platform, or a
            practical software solution, let&apos;s discuss how to support your
            goals.
          </p>
          <Button to="/contact">Start a Conversation</Button>
        </Container>
      </section>
    </main>
  )
}

export default OurWorkPage
