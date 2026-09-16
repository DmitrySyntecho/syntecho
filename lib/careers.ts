/* ── Careers page content ──────────────────────────────────────────────────
   Everything editable on /careers lives here so copy changes never require
   touching JSX. */

/* ── Open roles ──────────────────────────────────────────────────────────── */

/**
 * Where every apply button points — the role cards and the open-application
 * block at the foot of the page. One constant, so redirecting applications
 * later is a single edit.
 */
export const APPLY_URL =
  'https://forms.clickup.com/9017885203/f/8cr40gk-18877/RR96OHJ5MNOWSVT11Q'

export type Role = {
  title: string
  /** 3D rendered icon on the brand ink tile, matching the perks/values set. */
  icon: string
  department: string
  /** Every Syntecho role is remote; kept explicit so the card can state it. */
  location: string
  employmentType: 'Full-time' | 'Part-time' | 'Contract'
  description: string
}

/**
 * Empty this array and the section renders the "No open roles" state instead.
 *
 * NOTE: the titles and descriptions are the live roles from the previous
 * careers page. `department` and `employmentType` were not recorded anywhere
 * in the repo and are best guesses — confirm them before a hiring push.
 */
export const ROLES: Role[] = [
  {
    title: 'Senior Full-Stack Web Developer',
    icon: '/images/careers/icons/role-fullstack.webp',
    department: 'Engineering',
    location: 'Remote',
    employmentType: 'Full-time',
    description:
      'Lead development of modern web applications across frontend and backend, from architecture and APIs to deployment and support.',
  },
  {
    title: 'AI Agent & VoIP Telephony Specialist',
    icon: '/images/careers/icons/role-ai-voip.webp',
    department: 'Engineering',
    location: 'Remote',
    employmentType: 'Full-time',
    description:
      'Build AI-driven call flows, agent automations, and VoIP integrations that improve communication workflows and response speed.',
  },
  {
    title: 'PPC Specialist',
    icon: '/images/careers/icons/role-ppc.webp',
    department: 'Marketing',
    location: 'Remote',
    employmentType: 'Full-time',
    description:
      'Manage paid campaigns across Google Ads, Microsoft Ads, and social platforms with testing, tracking, and ROI reporting.',
  },
  {
    title: 'Video Editor / Content Creator',
    icon: '/images/careers/icons/role-video.webp',
    department: 'Marketing',
    location: 'Remote',
    employmentType: 'Full-time',
    description:
      'Create and edit video content for marketing campaigns, social channels, and brand storytelling across client accounts.',
  },
  {
    title: 'UX/UI Designer — Claude Code',
    icon: '/images/careers/icons/role-designer.webp',
    department: 'Design',
    location: 'Remote',
    employmentType: 'Full-time',
    description:
      'Design product interfaces and build them yourself in Claude Code. We are not looking for static mockups handed over a wall — we want a designer who turns a brief into a working, on-brand interface in code.',
  },
  {
    title: 'Business Analyst',
    icon: '/images/careers/icons/role-analyst.webp',
    department: 'Operations',
    location: 'Remote',
    employmentType: 'Full-time',
    description:
      'Translate business needs into clear requirements, process improvements, and technical direction that support delivery and growth.',
  },
]

/* ── Company history ─────────────────────────────────────────────────────── */

export type Milestone = {
  year: string
  title: string
  body: string
  image: string
  imageAlt: string
}

export const MILESTONES: Milestone[] = [
  {
    year: '2017',
    title: 'It started with events.',
    body: 'We launched as an events business and learned fast that a great event is only as good as the marketing that fills the room. Marketing was never a department we hired out. It was how we grew, from day one.',
    image: '/images/careers/story-2017-events.webp',
    imageAlt: 'An empty event hall lit in violet and cyan, stage screen glowing',
  },
  {
    year: '2020',
    title: 'The pandemic changed everything.',
    body: 'Events stopped overnight, and waiting it out was not an option. We adapted and found our way back through digital marketing. It worked so well that the clients we had built relationships with started asking us to do the same for them. So, we opened our first digital marketing company, built on a solution we had already proven on ourselves.',
    image: '/images/careers/story-2020-digital.webp',
    imageAlt: 'A laptop glowing on a desk by a rain-streaked window at night',
  },
  {
    year: '2023',
    title: 'We hit the wall every marketer hits.',
    body: 'Great campaigns kept running into the same ceiling: the software underneath them could not keep up. Ours and our clients’ alike. So, we partnered with engineers we trusted and opened our first software development company. Better campaigns needed better software, and now we could deliver both.',
    image: '/images/careers/story-2023-software.webp',
    imageAlt: 'A developer workstation with an ultrawide display glowing violet and cyan',
  },
  {
    year: '2026',
    title: 'We became Syntecho.',
    body: 'We brought marketing, software, and AI together as one company. Attention drives growth, growth demands better tools, and better tools now need AI. Syntecho handles everything technology-related a business needs, built by people who have worked in every part of that circle themselves.',
    image: '/images/careers/story-2026-syntecho.webp',
    imageAlt: 'Three streams of violet, orchid and cyan light braiding into one beam',
  },
]

/* ── Perks ───────────────────────────────────────────────────────────────── */

export type Perk = {
  /** 3D rendered icon on the brand ink tile — reads on light and dark cards. */
  icon: string
  title: string
  body: string
}

export const PERKS: Perk[] = [
  {
    icon: '/images/careers/icons/remote.webp',
    title: 'Fully remote',
    body: 'Work from wherever you do your best work. Our team is located all over the world, and every role at Syntecho is 100% remote. We collaborate in real time, with structured weekly syncs and clear expectations.',
  },
  {
    icon: '/images/careers/icons/team.webp',
    title: 'Small, senior team',
    body: 'No bloated hierarchies. Work directly with experienced specialists and client stakeholders on every project. Management is always within reach, so decisions get made in a conversation, not an approval chain.',
  },
  {
    icon: '/images/careers/icons/training.webp',
    title: 'Internal trainings',
    body: 'You will get direct training from our CEO on the newest AI tools, the latest marketing strategies, and best practices learned directly from top marketing executives at prestigious tech conferences.',
  },
  {
    icon: '/images/careers/icons/vacation.webp',
    title: 'Paid vacation time',
    body: 'Our team members enjoy paid vacation days every year, because good work needs real rest. When you take time off, we want you to actually switch off and come back recharged.',
  },
  {
    icon: '/images/careers/icons/sick.webp',
    title: 'Paid sick time',
    body: 'On top of paid vacation, you also get paid sick days off, no doctor’s note or proof required. When you are sick, your only job is to get better.',
  },
  {
    icon: '/images/careers/icons/ships.webp',
    title: 'Work that ships',
    body: 'Nothing you build here ends up in a drawer. Every project goes live for a real business that depends on it, and you see the numbers it moves afterwards.',
  },
]

/* ── Values ──────────────────────────────────────────────────────────────── */

export type Value = {
  /** 3D rendered icon on the brand ink tile — reads on light and dark cards. */
  icon: string
  title: string
  body: string
}

export const VALUES: Value[] = [
  {
    icon: '/images/careers/icons/result.webp',
    title: 'Result-oriented',
    body: 'We measure success by client outcomes, not hours logged. We keep learning, adapt to new tools fast, and choose the most cost-efficient path to real, measurable growth.',
  },
  {
    icon: '/images/careers/icons/integrity.webp',
    title: 'Integrity',
    body: 'Honesty runs through everything we do. We communicate openly about wins and setbacks and we use the same proven strategies for clients that we use for ourselves.',
  },
  {
    icon: '/images/careers/icons/accountability.webp',
    title: 'Accountability',
    body: 'Excellence starts with owning your work. We take full responsibility for what we deliver and hold each other to the highest standard, without excuses.',
  },
  {
    icon: '/images/careers/icons/professionalism.webp',
    title: 'Professionalism',
    body: 'We get the job done right. We deliver on our promises with precision, and we hold our work to a high standard because our clients build their businesses on it.',
  },
]

/* ── Team ────────────────────────────────────────────────────────────────── */

export type TeamMember = {
  name: string
  /** Shown under the name in the marquee card. */
  department: string
  photo: string
  /**
   * Set on the people shown as a leadership grid, with a job title and a short
   * bio instead of just a department label.
   */
  featured?: { title: string; bio: string }
  /**
   * Temporarily out of the public page. Kept in the data rather than deleted so
   * unhiding is a one-word change.
   */
  hidden?: boolean
}

/**
 * NOTE: photos are the real team headshots. The `department` values are an
 * assignment, not recorded fact — only Igor and Halina are documented elsewhere
 * in the repo (app/card/people.ts). Correct these before launch.
 *
 * Everyone except the three featured leaders is currently `hidden`. Remove that
 * flag to bring the full marquee back; the section switches presentation on its
 * own once there is more than the leadership grid to show.
 */
export const TEAM: TeamMember[] = [
  {
    name: 'Igor Ulasenka',
    department: 'Leadership',
    photo: '/images/team/igor-ulasenka.webp',
    featured: {
      title: 'CEO',
      bio: "Igor sets Syntecho's direction across marketing, software and AI, and runs the internal trainings the rest of the team learns from. He stays close to the work, which is why decisions here get made in a conversation rather than an approval chain.",
    },
  },
  {
    name: 'Halina Drankovich',
    department: 'Leadership',
    photo: '/images/team/halina-drankovich.webp',
    featured: {
      title: 'CEO & Lead of HR Department',
      bio: "Halina shares the CEO seat and leads the HR side of Syntecho, from the first conversation to your first month. If you apply, she is the person who reads it and the one who makes sure your onboarding is not a guessing game.",
    },
  },
  { name: 'Aleh Barzavets', department: 'Engineering', photo: '/images/team/aleh-barzavets.webp', hidden: true },
  { name: 'Alexandr Grinkevich', department: 'Engineering', photo: '/images/team/alexandr-grinkevich.webp', hidden: true },
  { name: 'Amalik Baghdasaryan', department: 'Engineering', photo: '/images/team/amalik-baghdasaryan.webp', hidden: true },
  { name: 'Artyom Skryba', department: 'Engineering', photo: '/images/team/artyom-skryba.webp', hidden: true },
  { name: 'Dmitry Spiridonov', department: 'Engineering', photo: '/images/team/dmitry-spiridonov.webp', hidden: true },
  { name: 'Dzmitru Turok', department: 'Engineering', photo: '/images/team/dzmitru-turok.webp', hidden: true },
  { name: 'Hovhannes Shitikyan', department: 'Engineering', photo: '/images/team/hovhannes-shitikyan.webp', hidden: true },
  { name: 'Illia Otroshko', department: 'Engineering', photo: '/images/team/illia-otroshko.webp', hidden: true },
  { name: 'Ivan Volkau', department: 'Engineering', photo: '/images/team/ivan-volkau.webp', hidden: true },
  { name: 'Konstantin Popov', department: 'Engineering', photo: '/images/team/konstantin-popov.webp', hidden: true },
  { name: 'Mate Managadze', department: 'Engineering', photo: '/images/team/mate-managadze.webp', hidden: true },
  { name: 'Muzammil Ahmad Shakeel', department: 'Engineering', photo: '/images/team/muzammil-ahmad-shakeel.webp', hidden: true },
  { name: 'Oleg Polyudov', department: 'Engineering', photo: '/images/team/oleg-polyudov.webp', hidden: true },
  { name: 'Saqib Liaquat', department: 'Engineering', photo: '/images/team/saqib-liaquat.webp', hidden: true },
  {
    name: 'Sergey Dvoezhonov',
    department: 'Engineering',
    photo: '/images/team/sergey-dvoezhonov.webp',
    featured: {
      title: 'Head of Technology',
      bio: "Sergey owns the technical side of everything Syntecho ships, from architecture decisions to the standards the engineering team works to. He is who you scope a project with and who reviews how it actually gets built.",
    },
  },
  { name: 'Viktor Ivanov', department: 'Engineering', photo: '/images/team/viktor-ivanov.webp', hidden: true },
  { name: 'Aksana Vaitsekhovich', department: 'Marketing', photo: '/images/team/aksana-vaitsekhovich.webp', hidden: true },
  { name: 'Anastasia Lavrenova', department: 'Marketing', photo: '/images/team/anastasia-lavrenova.webp', hidden: true },
  { name: 'Ekaterina Chertkova', department: 'Marketing', photo: '/images/team/ekaterina-chertkova.webp', hidden: true },
  { name: 'Jocelle Pizarra', department: 'Marketing', photo: '/images/team/jocelle-pizarra.webp', hidden: true },
  { name: 'Nastassia Pashkevich', department: 'Marketing', photo: '/images/team/nastassia-pashkevich.webp', hidden: true },
  { name: 'Elmira Gahverdieva', department: 'Design', photo: '/images/team/elmira-gahverdieva.webp', hidden: true },
  { name: 'Nino Shulaia', department: 'Design', photo: '/images/team/nino-shulaia.webp', hidden: true },
  { name: 'Galina Gahverdieva', department: 'Operations', photo: '/images/team/galina-gahverdieva.webp', hidden: true },
]

/* ── Shared ──────────────────────────────────────────────────────────────── */

export const CAREERS_EMAIL = 'hello@syntecho.com'

/**
 * Every apply button goes to the application form. The mailto is kept as the
 * fallback for when APPLY_URL is ever cleared.
 */
export function applyHref(roleTitle?: string) {
  if (APPLY_URL) return APPLY_URL
  const subject = roleTitle ? `Application — ${roleTitle}` : 'Working with Syntecho'
  return `mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(subject)}`
}

/** The leadership grid, in the order it should render. */
export const FEATURED_TEAM = TEAM.filter((m) => m.featured && !m.hidden)

/** Everyone else still on the page — feeds the marquee when it has people. */
export const MARQUEE_TEAM = TEAM.filter((m) => !m.featured && !m.hidden)
