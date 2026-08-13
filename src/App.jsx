import {
  BrowserRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
// placeholder dental illustrations removed when replacing About hero
// use public Logo.png for site branding
import './App.css'
import {
  clinicInfo,
  services,
  doctors,
  results,
  testimonialData,
  timeSlots,
  initialAppointments,
  navItems,
  getNextOpenDate,
  getDateOffset,
  toDateInputValue,
} from './data/clinicData'
import { MAP_EMBED_URL } from './config'
import { submitAppointmentToGoogleSheet } from './lib/googleSheets'

const seoMap = {
  '/': {
    title: 'Zebel Clinic | Premium Dental Care',
    description: 'Premium dental care at Zebel Clinic with a calm, modern approach to confident, comfortable smiles.',
  },
  '/about': {
    title: 'About Zebel Clinic | Premium Dental Care',
    description: 'Learn about Zebel Clinic, our patient-first philosophy and the calm, modern dental experience we provide.',
  },
  '/services': {
    title: 'Dental Services | Zebel Clinic',
    description: 'Explore the dental services available at Zebel Clinic, from general dentistry to cosmetic and restorative care.',
  },
  '/doctors': {
    title: 'Our Doctors | Zebel Clinic',
    description: 'Meet the dental team profiles at Zebel Clinic, with editable placeholder clinician information ready for real details.',
  },
  '/results': {
    title: 'Before & After Results | Zebel Clinic',
    description: 'View smile transformation placeholders and before-and-after treatment examples at Zebel Clinic.',
  },
  '/book-appointment': {
    title: 'Book an Appointment | Zebel Clinic',
    description: 'Book a dental appointment at Zebel Clinic and select a clinician, date and time that works for you.',
  },
  '/payment': {
    title: 'Payment | Zebel Clinic',
    description: 'Choose your payment method for your Zebel Clinic appointment request, including cash or bank transfer options.',
  },
  '/appointment-confirmation': {
    title: 'Appointment Confirmation | Zebel Clinic',
    description: 'Your Zebel Clinic appointment request has been received. Review your confirmation details here.',
  },
  '/contact': {
    title: 'Contact Zebel Clinic',
    description: 'Get in touch with Zebel Clinic to ask a question, make an enquiry or schedule a dental appointment.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Zebel Clinic',
    description: 'Review the placeholder privacy policy for Zebel Clinic and how patient information is handled.',
  },
  '/terms-and-conditions': {
    title: 'Terms & Conditions | Zebel Clinic',
    description: 'Read Zebel Clinic’s placeholder terms and conditions for appointments, payments and website usage.',
  },
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}

function AppShell() {
  const location = useLocation()

  useEffect(() => {
    const metaDescription = document.querySelector('meta[name="description"]')
    const routeMeta = seoMap[location.pathname] || seoMap['/']
    document.title = routeMeta.title
    if (metaDescription) {
      metaDescription.setAttribute('content', routeMeta.description)
    }
  }, [location])

  return (
    <>
      <ScrollToTop />
      <div className="site-shell">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/doctors" element={<DoctorsPage />} />
            <Route path="/results" element={<ResultsPage />} />
            <Route path="/book-appointment" element={<BookAppointmentPage />} />
            <Route path="/payment" element={<PaymentPage />} />
            <Route path="/appointment-confirmation" element={<AppointmentConfirmationPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPage />} />
            <Route path="/terms-and-conditions" element={<TermsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

function Header() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    setIsOpen(false)
  }, [useLocation().pathname])

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link to="/" className="brand" aria-label="Zebel Clinic home">
          <img src="/Logo.png" alt="Zebel Clinic logo" className="brand-logo" />
          <span>Zebel Clinic</span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <Link to="/book-appointment" className="btn btn-primary desktop-cta">
            Book Appointment
          </Link>
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="mobile-menu">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({ isActive }) => (isActive ? 'mobile-link active' : 'mobile-link')}>
              {item.label}
            </NavLink>
          ))}
          <Link to="/book-appointment" className="btn btn-primary mobile-cta">
            Book Appointment
          </Link>
        </div>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
          <div className="container footer-grid">
            <div>
              <Link to="/" className="brand footer-brand">
                <img src="/Logo.png" alt="Zebel Clinic logo" className="brand-logo" />
                <span>Zebel Clinic</span>
              </Link>
              <p className="footer-copy">
                Modern, patient-focused dental care designed around comfort, clarity and confident smiles.
              </p>
            </div>

            <div>
              <h3>Quick Links</h3>
              <ul className="footer-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/doctors">Doctors</Link></li>
                <li><Link to="/results">Results</Link></li>
                <li><Link to="/book-appointment">Book Appointment</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h3>Contact</h3>
              <ul className="footer-links contact-list">
                <li><a href={`tel:${clinicInfo.phone}`}>{clinicInfo.phone}</a></li>
                <li><a href={`mailto:${clinicInfo.email}`}>{clinicInfo.email}</a></li>
                <li>{clinicInfo.address}</li>
              </ul>
            </div>

            <div>
              <h3>Opening Hours</h3>
              <ul className="footer-links contact-list">
                <li>{clinicInfo.hours}</li>
                <li>WhatsApp: {clinicInfo.whatsapp}</li>
              </ul>
            </div>
          </div>

          <div className="container footer-bottom">
            <div className="footer-bottom-inner">
              <p>© Zebel Clinic. All rights reserved.</p>
              <div className="footer-legal">
                <Link to="/privacy-policy">Privacy Policy</Link>
                <span>•</span>
                <Link to="/terms-and-conditions">Terms & Conditions</Link>
              </div>
            </div>
          </div>
    </footer>
  )
}

function HomePage() {
  return (
    <>
      <section className="hero-section">
            <div className="container hero-grid">
              <div className="hero-copy">
                <span className="eyebrow">Professional dental care</span>
                <h1 className="hero-heading">
                  <span className="hero-lines desktop-lines">
                    <span>Confident Smiles</span>
                    <span className="nowrap">Begin With</span>
                    <span className="nowrap">Expert Care</span>
                  </span>
                  <span className="hero-lines mobile-lines">
                    <span>Confident Smiles</span>
                    <span className="nowrap">Begin With</span>
                    <span className="nowrap">Expert Care</span>
                  </span>
                </h1>
            <p>
              Calm, modern dentistry designed around comfort, clarity and a truly patient-first experience.
            </p>
            <div className="hero-actions">
              <Link to="/book-appointment" className="btn btn-primary">Book Appointment</Link>
              <Link to="/services" className="btn btn-secondary">View Services</Link>
            </div>
            <ul className="mini-points">
              <li>Comfort-focused consultations</li>
              <li>Modern treatment planning</li>
              <li>Warm, reassuring care</li>
            </ul>
          </div>
          <div className="hero-visual">
            <div className="hero-image-card">
              <img src="/Hero.png" alt="Zebel Clinic hero" loading="eager" />
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-grid">
          <div><strong>Patient-first</strong><span>Calm care experience</span></div>
          <div><strong>Flexible</strong><span>Easy appointment flow</span></div>
          <div><strong>Modern</strong><span>Thoughtful treatment planning</span></div>
          <div><strong>Trustworthy</strong><span>Clear communication</span></div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Why choose Zebel Clinic</span>
            <h2>Dental care that feels as good as it looks</h2>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">01</div>
              <h3>Comfortable visits</h3>
              <p>Thoughtful treatment environments and a patient-first flow that keeps care calm and manageable.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">02</div>
              <h3>Personalised planning</h3>
              <p>Every recommendation is guided by your goals, needs and the clinical picture discussed with you.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">03</div>
              <h3>Modern clinical care</h3>
              <p>Professional, clean and medically focused care designed to feel reassuring without being intimidating.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block section-soft">
        <div className="container">
          <div className="section-heading inline-heading">
            <div>
              <span className="eyebrow">Featured services</span>
              <h2>Care that supports every stage of your smile</h2>
            </div>
            <Link to="/services" className="text-link">View all services</Link>
          </div>
          <div className="services-grid home-services">
            {services.slice(0, 3).map((service) => (
              <div key={service.id} className="service-card">
                <img src={service.image} alt={service.name} loading="lazy" decoding="async" />
                <div className="service-card-body">
                  <h3>{service.name}</h3>
                  <p>{service.short}</p>
                  <p className="price-tag">{service.price}</p>
                  <div className="card-actions">
                    <Link to={`/services/${service.slug}`} className="text-link small">Learn More</Link>
                    <Link to={`/book-appointment?service=${service.slug}`} className="btn btn-primary small-btn">Book Appointment</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="section-link-row">
            <Link to="/services" className="btn btn-secondary">View All Services</Link>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container split-layout about-home">
          <div>
            <span className="eyebrow">About the clinic</span>
            <h2>Professional care in a warm, welcoming setting</h2>
            <p>
              Zebel Clinic combines clinical excellence with a calm, reassuring patient experience. Our approach focuses on clear communication, personalised planning and comfortable treatment environments.
            </p>
            <div style={{ marginTop: 18 }}>
              <Link to="/about" className="btn btn-secondary">Learn More</Link>
            </div>
          </div>
          <div className="image-panel">
            <img src="/Heroabout.png" alt="About Zebel Clinic" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="section-block section-soft">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Our team</span>
            <h2>Meet the doctors</h2>
          </div>
          <div className="doctors-grid home-doctors">
            {doctors.slice(0, 3).map((doctor) => (
              <div key={doctor.id} className="doctor-card">
                <img src={doctor.image} alt={doctor.name} loading="lazy" />
                <div className="doctor-card-body">
                  <h3>{doctor.name}</h3>
                  <p className="specialty">{doctor.specialty}</p>
                  <p>{doctor.bio}</p>
                  <div className="card-actions">
                    <Link to="/doctors" className="text-link small">View profile</Link>
                    <Link to="/book-appointment" className="btn btn-primary small-btn">Book appointment</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="section-link-row">
            <Link to="/doctors" className="btn btn-secondary">View All Doctors</Link>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="section-heading inline-heading">
            <div>
              <span className="eyebrow">Before & after</span>
              <h2>Smile transformations</h2>
            </div>
            <Link to="/results" className="text-link">View results</Link>
          </div>
          <div className="results-preview-grid">
            {results.slice(0, 3).map((result) => (
              <div key={result.id} className="result-card">
                <img src={result.after} alt={result.title} loading="lazy" decoding="async" />
                <div className="result-card-body">
                  <span className="pill">{result.category}</span>
                  <h3>{result.title}</h3>
                  <p>{result.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block section-soft testimonial-block">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Patient experience</span>
            <h2>What patients say</h2>
          </div>
          <div className="testimonials-grid">
            {testimonialData.map((item) => (
              <div key={item.treatment} className="testimonial-card">
                <p className="quote">“{item.quote}”</p>
                <div className="testimonial-meta">
                  <strong>{item.name}</strong>
                  <span>{item.treatment}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block appointment-banner">
        <div className="container appointment-banner-inner">
          <div>
            <span className="eyebrow">Ready to book?</span>
            <h2>Let’s plan your next appointment</h2>
          </div>
          <Link to="/book-appointment" className="btn btn-primary">Book Appointment</Link>
        </div>
      </section>
    </>
  )
}

function AboutPage() {
  return (
    <div className="page-shell about-page">
          <div className="page-header container about-hero">
            <div className="about-hero-inner">
              <span className="eyebrow">ABOUT ZEBEL CLINIC</span>
              <h1 className="about-heading">
                <span>Thoughtful care in a</span>
                <span className="nowrap">calm, modern clinic</span>
              </h1>
              <p>
                At Zebel Clinic, we are committed to providing high-quality dental care in a comfortable, modern environment. Our clinic is designed around your well-being, with a focus on safety, precision, and a positive patient experience.
              </p>
            </div>
          </div>

      <section className="section-block section-soft mission-section">
        <div className="container split-layout reversed">
          <div className="mission-heading">
            <h2>Our mission</h2>
          </div>

          <div className="image-panel">
            <img src="/Heroabout.png" alt="Our mission" loading="lazy" />
          </div>

          <div className="mission-body">
            <p>
              To provide a premium dental experience rooted in trust, comfort and clinical excellence. We aim to help patients feel informed and confident about every step of their treatment.
            </p>
            <ul className="check-list">
              <li>Warm, respectful communication</li>
              <li>Clear treatment discussions</li>
              <li>Comfortable, hygienic care</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container three-col">
          <div className="info-card tall-card">
            <h3>Modern dental care</h3>
            <p>Thoughtful assessments and treatment planning built around patient comfort and long-term wellbeing.</p>
          </div>
          <div className="info-card tall-card">
            <h3>Comfortable environment</h3>
            <p>A calm, clean and reassuring clinical experience designed to reduce stress and increase confidence.</p>
          </div>
          <div className="info-card tall-card">
            <h3>Hygiene & safety</h3>
            <p>Professional, carefully managed treatment spaces and a strong focus on cleanliness and safety standards.</p>
          </div>
        </div>
      </section>

      <section className="section-block section-soft">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Technology</span>
            <h2>Thoughtful clinical tools</h2>
          </div>
          <div className="three-col">
            <div className="info-card tall-card">
              <h3>Digital planning</h3>
              <p>Visual treatment guidance and clear planning can support better communication and patient confidence.</p>
            </div>
            <div className="info-card tall-card">
              <h3>Careful assessment</h3>
              <p>Detailed clinical reviews and treatment discussions help ensure next steps are clear and well informed.</p>
            </div>
            <div className="info-card tall-card">
              <h3>Comfort-focused workflow</h3>
              <p>A measured patient journey helps reduce anxiety while keeping care efficient and organised.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Meet the doctors</span>
            <h2>Placeholder clinician profiles</h2>
          </div>
          <div className="doctors-grid">
            {doctors.map((doctor) => (
              <div key={doctor.id} className="doctor-card">
                <img src={doctor.image} alt={doctor.name} loading="lazy" />
                <div className="doctor-card-body">
                  <h3>{doctor.name}</h3>
                  <p className="specialty">{doctor.specialty}</p>
                  <p>{doctor.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block appointment-banner">
        <div className="container appointment-banner-inner">
          <div>
            <span className="eyebrow">Book a consultation</span>
            <h2>Begin with a conversation tailored to your smile goals</h2>
          </div>
          <Link to="/book-appointment" className="btn btn-primary">Book Appointment</Link>
        </div>
      </section>
    </div>
  )
}

function ServicesPage() {
  return (
    <div className="page-shell">
      <div className="page-header container">
        <span className="eyebrow">Our services</span>
        <h1>Comprehensive dental care for every stage</h1>
      </div>
      <section className="section-block">
        <div className="container services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <img src={service.image} alt={service.name} loading="lazy" decoding="async" />
              <div className="service-card-body">
                <h3>{service.name}</h3>
                <p>{service.short}</p>
                <div className="card-actions">
                  <Link to={`/services/${service.slug}`} className="text-link small">Learn More</Link>
                  <Link to={`/book-appointment?service=${service.slug}`} className="btn btn-primary small-btn">Book Appointment</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function ServiceDetailPage() {
  const { slug } = useParams()
  const service = services.find((item) => item.slug === slug)

  if (!service) {
    return <NotFoundPage />
  }

  return (
    <div className="page-shell">
      <div className="container detail-hero">
        <div>
          <span className="eyebrow">Service detail</span>
          <h1>{service.name}</h1>
          <p>{service.description}</p>
          <div className="detail-actions">
            <span className="price-badge">{service.price}</span>
            <Link to={`/book-appointment?service=${service.slug}`} className="btn btn-primary">Book Appointment</Link>
          </div>
        </div>
        <img src={service.image} alt={service.name} className="detail-image" loading="lazy" decoding="async" />
      </div>

      <section className="section-block">
        <div className="container info-grid detail-grid">
          <div className="info-card">
            <h3>Who it may be suitable for</h3>
            <ul className="check-list compact-list">
              {service.suitableFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="info-card">
            <h3>What the treatment generally involves</h3>
            <ul className="check-list compact-list">
              {service.involves.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-block section-soft">
        <div className="container">
          <div className="details-two-col">
            <div className="info-card">
              <h3>What is included</h3>
              <ul className="check-list compact-list">
                {service.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="info-card">
              <h3>Benefits</h3>
              <ul className="check-list compact-list">
                {service.benefits.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container faq-section">
          <div className="section-heading">
            <span className="eyebrow">FAQ</span>
            <h2>Common questions</h2>
          </div>
          <div className="faq-list">
            {service.faq.map((item) => (
              <div key={item.q} className="faq-item">
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
          <div className="disclaimer-box">
            <p> Treatment suitability and outcomes vary by patient. Please consult a qualified dental professional for personalised advice.</p>
          </div>
        </div>
      </section>

      <section className="section-block appointment-banner">
        <div className="container appointment-banner-inner">
          <div>
            <span className="eyebrow">Ready to start?</span>
            <h2>Book a consultation for {service.name}</h2>
          </div>
          <Link to={`/book-appointment?service=${service.slug}`} className="btn btn-primary">Book Appointment</Link>
        </div>
      </section>
    </div>
  )
}

function DoctorsPage() {
  return (
    <div className="page-shell">
      <div className="page-header container">
        <span className="eyebrow">Our team</span>
        <h1>Doctors and clinical specialists</h1>
      </div>
      <section className="section-block">
        <div className="container doctors-grid">
          {doctors.map((doctor) => (
            <div key={doctor.id} className="doctor-card full-card">
              <img src={doctor.image} alt={doctor.name} loading="lazy" />
              <div className="doctor-card-body">
                <h3>{doctor.name}</h3>
                <p className="specialty">{doctor.specialty}</p>
                <p>{doctor.bio}</p>
                <div className="card-actions">
                  <Link to="/book-appointment" className="btn btn-primary small-btn">Book appointment</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function ResultsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const categories = ['All', ...new Set(results.map((item) => item.category))]
  const visibleResults = selectedCategory === 'All' ? results : results.filter((item) => item.category === selectedCategory)

  return (
    <div className="page-shell">
      <div className="page-header container">
        <span className="eyebrow">Before & after</span>
        <h1>Smile transformations</h1>
      </div>

      <section className="section-block">
        <div className="container">
          <div className="filter-bar" aria-label="Result filters">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={selectedCategory === category ? 'filter-btn active' : 'filter-btn'}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="results-grid">
            {visibleResults.map((result) => (
              <div key={result.id} className="result-card">
                <img src={result.after} alt={result.title} loading="lazy" decoding="async" />
                <div className="result-card-body">
                  <span className="pill">{result.category}</span>
                  <h3>{result.title}</h3>
                  <p>{result.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="disclaimer-box">
            <p>Patient results vary. Images should only be published with appropriate patient consent.</p>
          </div>
        </div>
      </section>

      <section className="section-block appointment-banner">
        <div className="container appointment-banner-inner">
          <div>
            <span className="eyebrow">Book a consultation</span>
            <h2>Discuss your smile goals with our team</h2>
          </div>
          <Link to="/book-appointment" className="btn btn-primary">Book Appointment</Link>
        </div>
      </section>
    </div>
  )
}

function ResultComparisonCard({ item }) {
  const [position, setPosition] = useState(50)

  return (
    <article className="result-comparison-card">
      <div className="comparison-slider" aria-label={`${item.title} before and after comparison`}>
        <img src={item.before} alt={`${item.title} before`} className="before-image" loading="lazy" decoding="async" />
        <div className="after-image-wrapper" style={{ width: `${position}%` }}>
          <img src={item.after} alt={`${item.title} after`} className="after-image" loading="lazy" decoding="async" />
        </div>
        <div className="divider" style={{ left: `${position}%` }} />
        <input
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label="Drag to compare before and after"
        />
      </div>
      <div className="result-card-body">
        <span className="pill">{item.category}</span>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>
    </article>
  )
}

function readAppointments() {
  try {
    const data = JSON.parse(localStorage.getItem('zebel-appointments') || '[]')
    return Array.isArray(data) && data.length ? data : initialAppointments
  } catch {
    return initialAppointments
  }
}

function writeAppointments(value) {
  localStorage.setItem('zebel-appointments', JSON.stringify(value))
}

function BookAppointmentPage() {
  const navigate = useNavigate()
  const [searchParams] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    return params.get('service') || ''
  })

  const initialService = services.find((service) => service.slug === searchParams)?.name || services[0].name
  const minDate = getNextOpenDate()
  const [form, setForm] = useState({
    service: initialService,
    doctorId: doctors[0].id,
    date: getNextOpenDate(),
    time: '',
    name: '',
    phone: '',
    email: '',
    notes: '',
  })
  const [dateError, setDateError] = useState('')

  const selectedDoctor = doctors.find((doctor) => doctor.id === form.doctorId) || doctors[0]
  const reservedSlots = useMemo(() => {
    const appointments = readAppointments()
    return appointments
      .filter(
        (appointment) => appointment.doctorId === form.doctorId && appointment.date === form.date && appointment.status !== 'Cancelled',
      )
      .map((appointment) => appointment.time)
  }, [form.doctorId, form.date])

  const openSlots = timeSlots.map((slot) => ({ slot, reserved: reservedSlots.includes(slot) }))

  useEffect(() => {
    if (form.time && reservedSlots.includes(form.time)) {
      setForm((current) => ({ ...current, time: '' }))
    }
  }, [form.time, reservedSlots])

  const handleChange = (event) => {
    const { name, value } = event.target

    if (name === 'date') {
      const date = new Date(`${value}T00:00:00`)
      if (date.getDay() === 0 || date.getDay() === 6) {
        setDateError('The clinic is closed on Saturdays and Sundays. Please select a Monday–Friday appointment date.')
        return
      }

      setDateError('')
    }

    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!form.name || !form.phone || !form.email || !form.time) {
      return
    }

    const date = new Date(`${form.date}T00:00:00`)
    const day = date.getDay()
    if (day === 0 || day === 6) {
      setDateError('The clinic is closed on Saturdays and Sundays. Please select a Monday–Friday appointment date.')
      return
    }

    setDateError('')

    if (reservedSlots.includes(form.time)) {
      return
    }

    const booking = {
      id: generateBookingReference(),
      reference: generateBookingReference(),
      service: form.service,
      serviceId: services.find((service) => service.name === form.service)?.slug || form.service,
      doctor: selectedDoctor.name,
      doctorId: selectedDoctor.id,
      date: form.date,
      time: form.time,
      patientName: form.name,
      phone: form.phone,
      email: form.email,
      notes: form.notes,
      paymentMethod: 'Not selected',
      paymentStatus: 'Pending',
      status: 'Pending',
      createdAt: new Date().toISOString(),
    }

    const existing = readAppointments()
    const nextBookings = [...existing, booking]
    writeAppointments(nextBookings)
    localStorage.setItem('zebel-pending-booking', JSON.stringify(booking))
    navigate('/payment')
  }

  return (
    <div className="page-shell">
      <div className="page-header container">
        <span className="eyebrow">Book appointment</span>
        <h1>Choose a time that works for you</h1>
      </div>

      <section className="section-block">
        <div className="container booking-layout">
          <form className="booking-form" onSubmit={handleSubmit}>
            <div className="field-grid two-up">
              <div className="field">
                <label htmlFor="service">Service</label>
                <select id="service" name="service" value={form.service} onChange={handleChange}>
                  {services.map((service) => (
                    <option key={service.id} value={service.name}>
                      {service.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="doctorId">Doctor</label>
                <select id="doctorId" name="doctorId" value={form.doctorId} onChange={handleChange}>
                  {doctors.map((doctor) => (
                    <option key={doctor.id} value={doctor.id}>{doctor.name} — {doctor.specialty}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field-grid two-up">
              <div className="field">
                <label htmlFor="date">Date</label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  min={minDate}
                  value={form.date}
                  onChange={handleChange}
                  onKeyDown={(event) => {
                    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
                      event.preventDefault()
                    }
                  }}
                />
                {dateError && <p className="form-error">{dateError}</p>}
              </div>
              <div className="field">
                <label htmlFor="time">Time</label>
                <input id="time" name="time" type="text" value={form.time} readOnly placeholder="Select a time slot below" />
              </div>
            </div>

            <div className="slot-grid" aria-label="Available appointment slots">
              {openSlots.map(({ slot, reserved }) => (
                <button
                  key={slot}
                  type="button"
                  className={form.time === slot ? 'slot-btn selected' : reserved ? 'slot-btn reserved' : 'slot-btn'}
                  onClick={() => !reserved && setForm((current) => ({ ...current, time: slot }))}
                  disabled={reserved}
                  aria-label={reserved ? `${slot} reserved` : `${slot} available`}
                >
                  {reserved ? 'Reserved' : slot}
                </button>
              ))}
            </div>

            <div className="field-grid two-up">
              <div className="field">
                <label htmlFor="name">Patient name</label>
                <input id="name" name="name" type="text" placeholder="Enter patient name" value={form.name} onChange={handleChange} />
              </div>
              <div className="field">
                <label htmlFor="phone">Phone</label>
                <input id="phone" name="phone" type="tel" placeholder="Enter phone number" value={form.phone} onChange={handleChange} />
              </div>
            </div>

            <div className="field-grid">
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" placeholder="Enter email address" value={form.email} onChange={handleChange} />
              </div>
            </div>

            <div className="field-grid">
              <div className="field">
                <label htmlFor="notes">Notes / reason for visit</label>
                <textarea id="notes" name="notes" rows="4" placeholder="Tell us about your visit or any concerns" value={form.notes} onChange={handleChange} />
              </div>
            </div>

            <button type="submit" className="btn btn-primary full-width">Continue to Payment</button>
          </form>

          <aside className="booking-summary">
            <div className="summary-card">
              <span className="eyebrow">Appointment summary</span>
              <h3>{selectedDoctor.name}</h3>
              <p>{selectedDoctor.specialty}</p>
              <ul>
                <li><strong>Service:</strong> {form.service}</li>
                <li><strong>Date:</strong> {formatReadableDate(form.date)}</li>
                <li><strong>Time:</strong> {form.time || 'Select a time'}</li>
                <li><strong>Clinic hours:</strong> {clinicInfo.hours}</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}

function PaymentPage() {
  const navigate = useNavigate()
  const [booking, setBooking] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('zebel-pending-booking') || 'null')
    } catch {
      return null
    }
  })
  const [paymentMethod, setPaymentMethod] = useState('cash')
  const [receipt, setReceipt] = useState('')
  const [sheetMessage, setSheetMessage] = useState('')

  useEffect(() => {
    if (!booking) {
      navigate('/book-appointment')
    }
  }, [booking, navigate])

  if (!booking) {
    return null
  }

  const handleConfirm = async () => {
    const updatedBooking = {
      ...booking,
      paymentMethod: paymentMethod === 'cash' ? 'Cash on Arrival' : 'Online Payment / Bank Transfer',
      paymentStatus: paymentMethod === 'cash' ? 'Pending' : 'Awaiting payment',
      status: 'Pending',
      receiptName: receipt || 'No receipt uploaded',
    }

    const result = await submitAppointmentToGoogleSheet(updatedBooking)
    updatedBooking.googleSheetStatus = result.localOnly
      ? 'Google Sheets is not configured yet. Your appointment was saved locally and will sync once the endpoint is added.'
      : 'Appointment sent to Google Sheets successfully.'
    setSheetMessage(updatedBooking.googleSheetStatus)

    const appointments = readAppointments()
    const updatedAppointments = appointments.map((item) => (item.id === updatedBooking.id ? updatedBooking : item))
    writeAppointments(updatedAppointments)
    localStorage.setItem('zebel-confirmed-booking', JSON.stringify(updatedBooking))
    localStorage.setItem('zebel-sheet-status', JSON.stringify(updatedBooking.googleSheetStatus))
    navigate('/appointment-confirmation')
  }

  return (
    <div className="page-shell">
      <div className="page-header container">
        <span className="eyebrow">Payment</span>
        <h1>Choose your payment method</h1>
      </div>

      <section className="section-block">
        <div className="container payment-layout">
          <div className="payment-card">
            <div className="payment-option-head">
              <h3>Payment choice</h3>
            </div>
            <div className="radio-group">
              <label className={paymentMethod === 'cash' ? 'radio-option selected' : 'radio-option'}>
                <input type="radio" name="paymentMethod" value="cash" checked={paymentMethod === 'cash'} onChange={() => setPaymentMethod('cash')} />
                Cash on Arrival
              </label>
              <label className={paymentMethod === 'online' ? 'radio-option selected' : 'radio-option'}>
                <input type="radio" name="paymentMethod" value="online" checked={paymentMethod === 'online'} onChange={() => setPaymentMethod('online')} />
                Online Payment / Bank Transfer
              </label>
            </div>

            {paymentMethod === 'online' && (
              <div className="bank-card">
                <h3>Payment details</h3>
                <div className="bank-grid">
                  <div><span>Bank Name</span><strong>{clinicInfo.paymentDetails.bankName}</strong></div>
                  <div><span>Account Title</span><strong>{clinicInfo.paymentDetails.accountTitle}</strong></div>
                  <div><span>Account Number</span><strong>{clinicInfo.paymentDetails.accountNumber}</strong></div>
                  <div><span>IBAN</span><strong>{clinicInfo.paymentDetails.iban}</strong></div>
                </div>
                <p className="bank-instructions">{clinicInfo.paymentDetails.instructions}</p>
                <div className="field">
                  <label htmlFor="receipt-upload">Upload payment receipt</label>
                  <input id="receipt-upload" type="file" accept="image/*,.pdf" onChange={(event) => setReceipt(event.target.files?.[0]?.name || '')} />
                </div>
                <p className="payment-note">Please complete the payment and upload your payment receipt.</p>
              </div>
            )}

            {paymentMethod === 'cash' && (
              <div className="cash-note">
                <p>The patient will pay at the clinic on arrival.</p>
              </div>
            )}

            {sheetMessage && <p className="success-message">{sheetMessage}</p>}
            <button type="button" className="btn btn-primary full-width" onClick={handleConfirm}>Confirm Appointment</button>
          </div>

          <aside className="booking-summary">
            <div className="summary-card">
              <span className="eyebrow">Appointment summary</span>
              <h3>{booking.service}</h3>
              <ul>
                <li><strong>Doctor:</strong> {booking.doctor}</li>
                <li><strong>Date:</strong> {formatReadableDate(booking.date)}</li>
                <li><strong>Time:</strong> {booking.time}</li>
                <li><strong>Patient:</strong> {booking.patientName}</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}

function AppointmentConfirmationPage() {
  const [booking, setBooking] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('zebel-confirmed-booking') || 'null')
    } catch {
      return null
    }
  })
  const [sheetStatus, setSheetStatus] = useState(() => {
    try {
      return localStorage.getItem('zebel-sheet-status') || ''
    } catch {
      return ''
    }
  })

  useEffect(() => {
    if (!booking) {
      try {
        const pending = JSON.parse(localStorage.getItem('zebel-pending-booking') || 'null')
        setBooking(pending)
      } catch {
        setBooking(null)
      }
    }
  }, [booking])

  if (!booking) {
    return <NotFoundPage />
  }

  return (
    <div className="page-shell">
      <div className="container confirmation-card-wrap">
        <div className="confirmation-card">
          <span className="eyebrow">Appointment Request Received</span>
          <h1>Thank you for booking</h1>
          <div className="confirmation-grid">
            <div><span>Patient name</span><strong>{booking.patientName}</strong></div>
            <div><span>Doctor</span><strong>{booking.doctor}</strong></div>
            <div><span>Service</span><strong>{booking.service}</strong></div>
            <div><span>Date</span><strong>{formatReadableDate(booking.date)}</strong></div>
            <div><span>Time</span><strong>{booking.time}</strong></div>
            <div><span>Appointment status</span><strong>{booking.status || 'Pending'}</strong></div>
            <div><span>Payment method</span><strong>{booking.paymentMethod || 'Not selected'}</strong></div>
            <div><span>Booking reference</span><strong>{booking.id || booking.reference || 'ZBC-PLACEHOLDER'}</strong></div>
          </div>

          {sheetStatus && <p className="success-message">{sheetStatus}</p>}
          <div className="confirmation-actions">
            <Link to="/contact" className="btn btn-secondary">Contact clinic</Link>
            <Link to="/" className="btn btn-primary">Return Home</Link>
            <Link to="/book-appointment" className="btn btn-secondary">Book another appointment</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="page-shell">
      <div className="page-header container">
        <span className="eyebrow">Contact us</span>
        <h1>Let’s plan your next visit</h1>
      </div>

      <section className="section-block">
        <div className="container contact-layout">
          <div className="contact-info-card">
            <h3>Clinic details</h3>
            <ul className="contact-list compact-list">
              <li><strong>Address:</strong> {clinicInfo.address}</li>
              <li><strong>Phone:</strong> {clinicInfo.phone}</li>
              <li><strong>WhatsApp:</strong> {clinicInfo.whatsapp}</li>
              <li><strong>Email:</strong> {clinicInfo.email}</li>
              <li><strong>Opening:</strong> {clinicInfo.hours}</li>
            </ul>
            <div className="map-box">
              <iframe
                title="Zebel Clinic map"
                src={MAP_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <form className="booking-form contact-form" onSubmit={handleSubmit}>
            <div className="field-grid two-up">
              <div className="field">
                <label htmlFor="contact-name">Name</label>
                <input id="contact-name" type="text" placeholder="Your name" />
              </div>
              <div className="field">
                <label htmlFor="contact-email">Email</label>
                <input id="contact-email" type="email" placeholder="Your email" />
              </div>
            </div>
            <div className="field-grid">
              <div className="field">
                <label htmlFor="contact-subject">Subject</label>
                <input id="contact-subject" type="text" placeholder="How can we help?" />
              </div>
            </div>
            <div className="field-grid">
              <div className="field">
                <label htmlFor="contact-message">Message</label>
                <textarea id="contact-message" rows="5" placeholder="Tell us about your enquiry" />
              </div>
            </div>
            <button type="submit" className="btn btn-primary full-width">Send enquiry</button>
            {submitted && <p className="success-message">Your message has been captured for the clinic team to review.</p>}
            <Link to="/book-appointment" className="btn btn-secondary full-width">Book Appointment</Link>
          </form>
        </div>
      </section>
    </div>
  )
}

function PrivacyPage() {
  return (
    <div className="page-shell legal-page">
      <div className="container">
        <div className="page-header small-header">
          <span className="eyebrow">Privacy Policy</span>
          <h1>Privacy and data handling</h1>
        </div>
        <div className="legal-block">
          <p>Zebel Clinic is committed to respectful handling of patient and website visitor information. This page is a placeholder policy and should be reviewed by the clinic before publication.</p>
          <h2>Information collected</h2>
          <p>We may collect contact form details, appointment information, payment information, uploaded receipts, cookie and analytics data, and any information provided during enquiries or bookings.</p>
          <h2>How it is used</h2>
          <p>This information may be used to respond to enquiries, manage appointments, process payments, and improve the website experience. We do not claim compliance with any specific legal framework unless it has been formally confirmed.</p>
          <h2>Data storage and third parties</h2>
          <p>Information may be stored securely and shared only where necessary with trusted service providers or payment-related processing partners. The clinic should confirm the final list of providers before launch.</p>
          <h2>Your rights</h2>
          <p>Patients and website users may request information about their data and may ask for updates to personal details where appropriate. The clinic should provide final contact details and a review process before going live.</p>
          <p>If you need to speak with the clinic about privacy or data requests, please contact: {clinicInfo.email}</p>
        </div>
      </div>
    </div>
  )
}

function TermsPage() {
  return (
    <div className="page-shell legal-page">
      <div className="container">
        <div className="page-header small-header">
          <span className="eyebrow">Terms & Conditions</span>
          <h1>Website and appointment terms</h1>
        </div>
        <div className="legal-block">
          <p>These terms are a placeholder and should be reviewed and approved by the clinic before launch.</p>
          <h2>Appointment requests</h2>
          <p>Appointment requests made through the website are not guaranteed until confirmed by the clinic. Availability and appointment times are subject to scheduling.</p>
          <h2>Cancellation and changes</h2>
          <p>Patients should contact the clinic as early as possible if they need to reschedule or cancel an appointment. Final cancellation policy should be confirmed by the clinic.</p>
          <h2>Payments</h2>
          <p>Cash payments and online transfer instructions are provided as placeholders until the clinic finalises its payment arrangements. Payment verification is handled according to the clinic’s process.</p>
          <h2>Medical disclaimer</h2>
          <p>Dental treatment suitability and outcomes vary by patient. Please consult a qualified dental professional for personalised advice.</p>
          <h2>Website usage</h2>
          <p>Website content is supplied for information and scheduling support. It should not be considered a substitute for clinical advice or direct consultation.</p>
          <p>Contact: {clinicInfo.email}</p>
        </div>
      </div>
    </div>
  )
}

function NotFoundPage() {
  return (
    <div className="page-shell">
      <div className="container not-found-wrap">
        <div className="not-found-card">
          <span className="eyebrow">404</span>
          <h1>Page not found</h1>
          <p>The page you are looking for may have moved or does not exist.</p>
          <Link to="/" className="btn btn-primary">Return Home</Link>
        </div>
      </div>
    </div>
  )
}

function HomeLink() {
  return <Link to="/">Home</Link>
}

function formatReadableDate(value) {
  if (!value) return 'Not selected'
  const date = new Date(`${value}T00:00:00`)
  return new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(date)
}

function generateBookingReference() {
  return `ZBC-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
}

export default App
