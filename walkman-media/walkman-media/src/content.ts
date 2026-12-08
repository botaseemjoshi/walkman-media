/**
 * All company copy below is taken from the official site, https://walkmanmedia.in
 * (retrieved Dec 2026). Nothing here is invented: there are no clients,
 * testimonials, awards or addresses because the official site publishes none.
 * Anything that is a placeholder is marked `placeholder: true`.
 */

export const brand = {
  name: 'WalkMan Media',
  short: 'WalkMan',
  positioning: 'AI-native marketing studio',
  headline: 'Your brand, in the right light.',
  description:
    'WalkMan Media creates, edits and grows your content with AI and human taste, from the first idea to the thousandth view.',
  pairing:
    'We pair the speed of AI with the judgement of people who care how things look and feel.',
  email: 'hello@walkmanmedia.com',
  emailHref: 'mailto:hello@walkmanmedia.com?subject=Project%20enquiry',
  website: 'https://walkmanmedia.in',
  tagline: 'AI content · Social · Video · Growth',
  year: 2026,
  // Not published on the official site; add them here when available and
  // they will render in the contact section automatically.
  phone: null as string | null,
  socials: [] as { label: string; href: string }[],
}

export const navLinks = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
]

export type Service = {
  title: string
  short: string
  description: string
  tags: string[]
  icon: string
}

export const services: Service[] = [
  {
    title: 'AI content generation',
    short: 'Content',
    description:
      'Captions, scripts, images and ad creatives made at scale, then polished by our editors so it sounds like you.',
    tags: ['Text', 'Image', 'Copy'],
    icon: 'sparkles',
  },
  {
    title: 'Meta and Instagram management',
    short: 'Social',
    description:
      'Content calendars, posting, community replies and monthly reports for Facebook and Instagram.',
    tags: ['Feed', 'Stories', 'Reels'],
    icon: 'smartphone',
  },
  {
    title: 'Video editing',
    short: 'Video',
    description:
      'Reels, shorts, YouTube and ad cuts with motion titles, captions, sound design and colour work.',
    tags: ['Reels', 'Shorts', 'Ads'],
    icon: 'clapperboard',
  },
  {
    title: 'Promotions and paid ads',
    short: 'Paid ads',
    description:
      'Meta and Google campaigns built around testing. We find what works, then put the budget behind it.',
    tags: ['Meta Ads', 'Google', 'Retargeting'],
    icon: 'rocket',
  },
  {
    title: 'AI avatars and virtual presenters',
    short: 'Avatars',
    description:
      'A digital spokesperson that speaks in many languages, so one shoot becomes a month of videos.',
    tags: ['Avatar', 'Voice', 'Dubbing'],
    icon: 'user-round',
  },
  {
    title: 'AI search optimisation',
    short: 'AI search',
    description:
      'Be the brand that ChatGPT, Gemini and Google AI answers recommend, not just the one in blue links.',
    tags: ['GEO', 'SEO', 'Local'],
    icon: 'search',
  },
  {
    title: 'Chatbots and WhatsApp automation',
    short: 'Automation',
    description:
      'Instant replies, lead capture and bookings on WhatsApp and Instagram DMs, any hour of the day.',
    tags: ['DM', 'WhatsApp', 'Leads'],
    icon: 'message-circle',
  },
  {
    title: 'Influencer and UGC campaigns',
    short: 'Creators',
    description:
      'We match you with creators, brief them, and turn their content into ads that feel real.',
    tags: ['Creators', 'UGC', 'Seeding'],
    icon: 'handshake',
  },
  {
    title: 'Brand identity and motion design',
    short: 'Identity',
    description:
      'Logos, colour, type and animated systems that make every post recognisable at a glance.',
    tags: ['Identity', 'Motion', 'Kits'],
    icon: 'palette',
  },
  {
    title: 'Analytics and growth dashboards',
    short: 'Analytics',
    description:
      'One live dashboard for reach, leads and sales, so you always know what your spend is doing.',
    tags: ['Reports', 'Tracking', 'Insights'],
    icon: 'bar-chart',
  },
]

export const reasons = {
  title: 'Why brands pick WalkMan.',
  lead: 'We pair the speed of AI with the judgement of people who care how things look and feel.',
  stats: [
    {
      value: '10×',
      label: 'Faster production',
      text: 'AI drafts in minutes. Editors refine for quality, so you get volume without the generic look.',
    },
    {
      value: '1 team',
      label: 'Content to conversion',
      text: 'Creative, ads, DMs and reporting under one roof. No hand-offs between five agencies.',
    },
  ],
  principles: [
    { label: 'Human taste', text: 'Every asset is reviewed by a person before it goes live.' },
    { label: 'Clear numbers', text: 'Simple reports that show what worked and what is next.' },
    {
      label: 'Made for your market',
      text: 'Content in English, Hindi and more, tuned to how your customers talk.',
    },
  ],
}

/** "How we work." — published on the official site. */
export const process = [
  { title: 'Listen', text: 'We learn your brand, audience and goals in one call.' },
  { title: 'Create', text: 'AI and editors produce your first batch within days.' },
  { title: 'Publish and promote', text: 'We post, run ads and answer your audience.' },
  { title: 'Improve', text: 'Monthly numbers guide what we make next.' },
]

/**
 * The official site lists no case studies, so these are clearly-labelled
 * showcase slots built from real service areas. Replace `title`, `client`,
 * `description` and `image` with a real project when one is ready.
 */
export type Showcase = {
  slot: string
  title: string
  area: string
  description: string
  poster: [string, string, string]
  tone: 'ink' | 'wine' | 'sand' | 'smoke'
  image?: string
  placeholder: true
}

export const showcases: Showcase[] = [
  {
    slot: '01',
    title: 'AI Content System',
    area: 'AI content generation',
    description:
      'Captions, scripts, images and ad creatives made at scale, then polished by our editors so it sounds like you.',
    poster: ['MADE', 'AT', 'SCALE'],
    tone: 'wine',
    placeholder: true,
  },
  {
    slot: '02',
    title: 'Reels & Short-form',
    area: 'Video editing',
    description:
      'Reels, shorts, YouTube and ad cuts with motion titles, captions, sound design and colour work.',
    poster: ['CUT', 'TO THE', 'BEAT'],
    tone: 'ink',
    placeholder: true,
  },
  {
    slot: '03',
    title: 'Performance Campaign',
    area: 'Promotions and paid ads',
    description:
      'Meta and Google campaigns built around testing. We find what works, then put the budget behind it.',
    poster: ['TEST', 'LEARN', 'SCALE'],
    tone: 'sand',
    placeholder: true,
  },
  {
    slot: '04',
    title: 'Identity in Motion',
    area: 'Brand identity and motion design',
    description:
      'Logos, colour, type and animated systems that make every post recognisable at a glance.',
    poster: ['SEEN', 'AT A', 'GLANCE'],
    tone: 'smoke',
    placeholder: true,
  },
]
