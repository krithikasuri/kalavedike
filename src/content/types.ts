export type ArtForm = 'Carnatic music' | 'Bharatanatyam' | 'Hindustani music' | 'Kathak' | 'Odissi'

interface ProgramDetails {
  id: string
  title: string
  artForm: ArtForm
  venue: string
  description: string
  sample: boolean
  tentative?: boolean
  artists?: { name: string; url?: string; photo?: string; photoAlt?: string }[]
  photo?: string
  photoAlt?: string
}

export type Program = ProgramDetails & (
  | { startsAt: string; endsAt?: string; date?: never }
  | { date: string; startsAt?: never; endsAt?: never }
)

export interface GalleryImage {
  id: string
  src: string
  alt: string
  caption: string
}

export interface Album {
  id: string
  eventId: string
  images: GalleryImage[]
}

export interface Trustee {
  id: string
  name: string
  role: string
  bio: string
  photo: string
  photoAlt: string
  sample: boolean
}

export type Sponsor = {
  id: string
  name: string
  description: string
  testimonial?: string
} & (
  | { placeholder: true; website?: never; logo?: never }
  | { placeholder: false; website: `https://${string}`; logo: string }
)

export interface Testimonial {
  id: string
  quote: string
  name: string
  context: string
  placeholder: boolean
  logo?: string
  logoAlt?: string
  logoPlaceholder?: boolean
  website?: string
}
