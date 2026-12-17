import { TestimonialsCarousel } from '../components/TestimonialsCarousel'
import { sponsorTestimonials } from '../content/sponsors'
import { site } from '../content/site'
import { sponsorPage } from '../content/sponsorPage'

export function SponsorsPage() {
  return (
    <>
      <section className="page-intro container">
        <p className="eyebrow">{site.tagline}</p>
        <h1>Support <em>the arts</em></h1>
        <p>{sponsorPage.introduction}</p>
      </section>
      <section className="sponsor-impact" aria-labelledby="sponsor-impact-title">
        <div className="container sponsor-impact-layout">
          <div>
            <p className="eyebrow">{sponsorPage.impact.eyebrow}</p>
            <h2 id="sponsor-impact-title">{sponsorPage.impact.title}</h2>
          </div>
          <div className="sponsor-impact-copy">{sponsorPage.impact.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        </div>
      </section>
      <section className="container sponsor-trust-section" aria-labelledby="sponsor-trust-title">
        <div className="sponsor-trust-intro">
          <p className="eyebrow">{sponsorPage.trust.eyebrow}</p>
          <h2 id="sponsor-trust-title">{sponsorPage.trust.title}</h2>
          <p>{sponsorPage.trust.introduction}</p>
          <p className="sponsor-registration">{sponsorPage.trust.registration}</p>
        </div>
        <div className="sponsor-benefit-grid">
          {sponsorPage.benefits.map((benefit) => (
            <article className="sponsor-benefit-card" key={benefit.id} aria-labelledby={`${benefit.id}-title`}>
              <h3 id={`${benefit.id}-title`}>{benefit.title}</h3>
              {benefit.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {'ways' in benefit && benefit.ways && <ul>{benefit.ways.map((way) => <li key={way}>{way}</li>)}</ul>}
            </article>
          ))}
        </div>
      </section>
      <section className="sponsor-contact" aria-labelledby="sponsor-contact-title">
        <div className="container sponsor-contact-inner">
          <div>
            <p className="eyebrow">{sponsorPage.contact.eyebrow}</p>
            <h2 id="sponsor-contact-title">{sponsorPage.contact.title}</h2>
          </div>
          <div>
            {sponsorPage.contact.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <a className="button button-primary sponsor-email" href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </div>
      </section>
      <section className="container sponsor-thank-you" aria-label="Thank you">
        <p className="eyebrow">With gratitude</p>
        <p>{sponsorPage.thankYou}</p>
      </section>
      <TestimonialsCarousel
        testimonials={sponsorTestimonials}
        eyebrow={sponsorPage.carousel.eyebrow}
        heading={sponsorPage.carousel.heading}
        introduction={sponsorPage.carousel.introduction}
        placeholderNotice={sponsorPage.carousel.notice}
        idPrefix="sponsor-testimonials"
      />
    </>
  )
}
