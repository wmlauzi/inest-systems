import { ArrowRight, Info } from 'lucide-react'
import { useEffect, useState } from 'react'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Container from '../components/ui/Container.jsx'
import Input from '../components/ui/Input.jsx'
import Select from '../components/ui/Select.jsx'
import Textarea from '../components/ui/Textarea.jsx'
import '../styles/contact.css'

const requiredFields = ['fullName', 'email', 'service', 'details']
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateField(name, value) {
  const trimmedValue = value.trim()

  if (name === 'fullName' && !trimmedValue) {
    return 'Enter your full name.'
  }

  if (name === 'email') {
    if (!trimmedValue) return 'Enter your email address.'
    if (!emailPattern.test(trimmedValue)) {
      return 'Enter an email address in a valid format.'
    }
  }

  if (name === 'service' && !trimmedValue) {
    return 'Select a service of interest.'
  }

  if (name === 'details' && !trimmedValue) {
    return 'Add details about your project or enquiry.'
  }

  return ''
}

function ContactPage() {
  const [errors, setErrors] = useState({})
  const [feedback, setFeedback] = useState(null)

  useEffect(() => {
    const description = document.querySelector('meta[name="description"]')
    const previousDescription = description?.getAttribute('content')

    document.title = 'Contact — iNest Systems'
    description?.setAttribute(
      'content',
      'Talk to iNest Systems about website development, custom software, digital solutions, IT services, technical support, and business technology consultations.',
    )

    return () => {
      if (description && previousDescription !== null) {
        description.setAttribute('content', previousDescription)
      }
    }
  }, [])

  function handleFormChange(event) {
    const { name, value } = event.target
    setFeedback(null)

    setErrors((currentErrors) => {
      if (!currentErrors[name]) return currentErrors

      const nextErrors = { ...currentErrors }
      const error = validateField(name, value)
      if (error) {
        nextErrors[name] = error
      } else {
        delete nextErrors[name]
      }
      return nextErrors
    })
  }

  function handleSubmit(event) {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)
    const nextErrors = {}

    requiredFields.forEach((field) => {
      const value = String(formData.get(field) ?? '')
      const error = validateField(field, value)
      if (error) nextErrors[field] = error
    })

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setFeedback({
        type: 'error',
        message: 'Please review the highlighted fields.',
      })
      form.querySelector(`[name="${Object.keys(nextErrors)[0]}"]`)?.focus()
      return
    }

    setFeedback({
      type: 'unavailable',
      message:
        'Your enquiry has not been sent. This form is not connected to a submission service yet.',
    })
  }

  return (
    <main id="main-content" className="contact-page" tabIndex="-1">
      <section className="contact-hero" aria-labelledby="contact-title">
        <Container className="contact-hero__content">
          <p className="contact-hero__eyebrow">Let&apos;s Work Together</p>
          <h1 id="contact-title">
            Let&apos;s talk about what your business needs next.
          </h1>
          <p>
            Whether you are exploring website design and development, custom
            software, digital solutions, or reliable IT support, share a few
            details to help us understand your needs.
          </p>
        </Container>
      </section>

      <section
        className="contact-main"
        aria-label="Contact information and project enquiry"
      >
        <Container className="contact-main__layout">
          <Card
            as="section"
            className="contact-inquiry"
            id="contact-form"
            aria-labelledby="contact-form-title"
          >
            <h2 id="contact-form-title">Project Inquiry</h2>
            <p className="contact-inquiry__intro">
              Tell us what you are looking to build, improve, or support.
            </p>

            <form
              className="contact-form"
              id="contact-inquiry-form"
              noValidate
              onChange={handleFormChange}
              onSubmit={handleSubmit}
            >
              <div className="contact-form__fields">
                <Input
                  autoComplete="name"
                  error={errors.fullName}
                  id="contact-full-name"
                  label="Full name"
                  name="fullName"
                  placeholder="Your full name"
                  required
                />
                <Input
                  autoComplete="organization"
                  id="contact-organization"
                  label="Company or organisation (optional)"
                  name="organization"
                  placeholder="Your company or organisation"
                />
                <Input
                  autoComplete="email"
                  error={errors.email}
                  id="contact-email"
                  label="Email address"
                  name="email"
                  placeholder="name@example.com"
                  required
                  type="email"
                />
                <Select
                  error={errors.service}
                  id="contact-service"
                  label="Service of interest"
                  name="service"
                  required
                >
                  <option value="">Choose a service</option>
                  <option value="Website Design & Development">
                    Website Design &amp; Development
                  </option>
                  <option value="Custom Software & Digital Solutions">
                    Custom Software &amp; Digital Solutions
                  </option>
                  <option value="IT Services & Support">
                    IT Services &amp; Support
                  </option>
                  <option value="Consultation">Consultation</option>
                  <option value="Other">Other</option>
                </Select>
                <div className="contact-form__details">
                  <Textarea
                    error={errors.details}
                    id="contact-details"
                    label="Project or enquiry details"
                    name="details"
                    placeholder="Tell us what you want to build, improve, or get support with."
                    required
                    rows={5}
                  />
                </div>
              </div>

              <p className="contact-form__notice">
                <Info aria-hidden="true" size={20} />
                <span>
                  This form is not connected to a message service yet.
                  Submitting it will not send your details.
                </span>
              </p>

              {feedback && (
                <p
                  className={`contact-form__feedback contact-form__feedback--${feedback.type}`}
                  role={feedback.type === 'error' ? 'alert' : 'status'}
                >
                  {feedback.message}
                </p>
              )}

              <Button className="contact-form__submit" type="submit">
                Send Project Inquiry
              </Button>
            </form>
          </Card>

          <div className="contact-aside">
            <Card
              as="section"
              className="contact-details"
              tone="muted"
              aria-labelledby="contact-details-title"
            >
              <h2 id="contact-details-title">Contact Information</h2>
              <p>
                No verified public email address, telephone number, office
                address, or social account is available in the current website
                materials, so those details are not displayed here.
              </p>
            </Card>

            <Card
              as="section"
              className="contact-next"
              tone="muted"
              aria-labelledby="contact-next-title"
            >
              <h2 id="contact-next-title">What Happens Next</h2>
              <p className="contact-next__intro">
                When an enquiry reaches the team, the expected steps are:
              </p>
              <ol className="contact-next__steps">
                <li>
                  <span aria-hidden="true">01</span>
                  <div>
                    <h3>Share your enquiry</h3>
                    <p>Describe what your business or organisation needs.</p>
                  </div>
                </li>
                <li>
                  <span aria-hidden="true">02</span>
                  <div>
                    <h3>Review your requirements</h3>
                    <p>We consider the goals and context you have shared.</p>
                  </div>
                </li>
                <li>
                  <span aria-hidden="true">03</span>
                  <div>
                    <h3>Discuss a suitable solution</h3>
                    <p>We explore an approach that fits the request.</p>
                  </div>
                </li>
                <li>
                  <span aria-hidden="true">04</span>
                  <div>
                    <h3>Outline next steps</h3>
                    <p>We clarify what would be involved in moving forward.</p>
                  </div>
                </li>
              </ol>
            </Card>
          </div>
        </Container>
      </section>

      <section className="contact-cta" aria-labelledby="contact-cta-title">
        <Container className="contact-cta__content">
          <p className="contact-cta__eyebrow">
            Technology that works for your business.
          </p>
          <h2 id="contact-cta-title">Ready to Get Started?</h2>
          <p>
            Tell us what your business needs. Let&apos;s explore how the right
            technology can move your work forward.
          </p>
          <Button href="#contact-form">
            Go to the Enquiry Form
            <ArrowRight aria-hidden="true" size={18} />
          </Button>
        </Container>
      </section>
    </main>
  )
}

export default ContactPage
