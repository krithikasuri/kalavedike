import data from './sponsors.json'
import { parseSponsors } from './parseContent'
import type { Testimonial } from './types'

export const sponsors = parseSponsors(data)

export const sponsorTestimonials: Testimonial[] = sponsors.map((sponsor) => ({
  id: sponsor.id,
  quote: sponsor.testimonial || 'An approved sponsor testimonial will be added here.',
  name: sponsor.name,
  context: sponsor.description,
  placeholder: sponsor.placeholder || !sponsor.testimonial,
  logo: sponsor.placeholder ? undefined : sponsor.logo,
  logoAlt: sponsor.placeholder ? `Logo placeholder for ${sponsor.name}` : `${sponsor.name} logo`,
  logoPlaceholder: sponsor.placeholder,
  website: sponsor.placeholder ? undefined : sponsor.website,
}))
