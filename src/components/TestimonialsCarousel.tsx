import { useState } from 'react'
import type { ReactNode } from 'react'
import { assetUrl } from '../content/site'
import type { Testimonial } from '../content/types'

interface TestimonialsCarouselProps {
  testimonials: Testimonial[]
  eyebrow?: string
  heading?: ReactNode
  introduction?: string
  placeholderNotice?: string
  idPrefix?: string
}

export function TestimonialsCarousel({
  testimonials,
  eyebrow = 'Community voices',
  heading = <>Voices from <em>our community.</em></>,
  introduction = 'A space for the experiences that bring us closer through the arts.',
  placeholderNotice = 'Placeholder text only. Approved testimonials will be added here; these are not actual quotes or endorsements.',
  idPrefix = 'testimonials',
}: TestimonialsCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const total = testimonials.length
  const index = Math.min(activeIndex, Math.max(total - 1, 0))
  const current = testimonials[index]
  const titleId = `${idPrefix}-title`
  const slideId = `${idPrefix}-slide`
  const move = (offset: number) => setActiveIndex((index + offset + total) % total)

  return (
    <section className="testimonials-section" aria-labelledby={titleId} aria-roledescription="carousel">
      <div className="container testimonials-layout">
        <div className="testimonials-intro">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={titleId}>{heading}</h2>
          <p>{introduction}</p>
          {testimonials.some((testimonial) => testimonial.placeholder) && <p className="testimonial-notice">{placeholderNotice}</p>}
        </div>
        <div className="testimonials-panel">
          {current ? <>
            <div className="testimonial-slide" id={slideId} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${total}`} aria-live="polite" aria-atomic="true">
              <p className="eyebrow">{current.placeholder ? 'Placeholder testimonial' : 'Community testimonial'}</p>
              <blockquote><p>{current.quote}</p></blockquote>
              {current.logo || current.logoPlaceholder
                ? <div className="testimonial-brand">
                  {current.logo
                    ? current.website
                      ? <a href={current.website} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${current.name} website (opens in a new tab)`}><img className="testimonial-brand-logo" src={assetUrl(current.logo)} alt={current.logoAlt || `${current.name} logo`} loading="lazy" /></a>
                      : <img className="testimonial-brand-logo" src={assetUrl(current.logo)} alt={current.logoAlt || `${current.name} logo`} loading="lazy" />
                    : <span className="testimonial-brand-placeholder" role="img" aria-label={current.logoAlt || `Logo placeholder for ${current.name}`} />}
                  <div>
                    <p className="testimonial-name">{current.name}</p>
                    {current.context && <p className="testimonial-context">{current.context}</p>}
                  </div>
                </div>
                : <>
                  <p className="testimonial-name">{current.name}</p>
                  {current.context && <p className="testimonial-context">{current.context}</p>}
                </>}
            </div>
            {total > 1 && <div className="testimonial-controls" onKeyDown={(event) => {
              if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                event.preventDefault()
                move(event.key === 'ArrowLeft' ? -1 : 1)
              }
            }}>
              <button type="button" className="testimonial-arrow" aria-label="Previous testimonial" aria-controls={slideId} onClick={() => move(-1)}><span aria-hidden="true">&larr;</span></button>
              <div className="testimonial-selectors" role="group" aria-label="Choose a testimonial">
                {testimonials.map((testimonial, position) => <button key={testimonial.id} type="button" aria-label={`Show testimonial ${position + 1}`} aria-controls={slideId} aria-current={position === index ? 'true' : undefined} onClick={() => setActiveIndex(position)}><span aria-hidden="true" /></button>)}
              </div>
              <span className="testimonial-counter">{index + 1} / {total}</span>
              <button type="button" className="testimonial-arrow" aria-label="Next testimonial" aria-controls={slideId} onClick={() => move(1)}><span aria-hidden="true">&rarr;</span></button>
            </div>}
          </> : <p className="testimonial-empty">Community stories will be shared here when available.</p>}
        </div>
      </div>
    </section>
  )
}
