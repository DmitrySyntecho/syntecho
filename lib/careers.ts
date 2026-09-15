/* ── Careers page content ──────────────────────────────────────────────────
   Everything editable on /careers lives here so copy changes never require
   touching JSX. */

/* ── Open roles ──────────────────────────────────────────────────────────── */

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
}

/**
 * NOTE: photos are the real team headshots. The `department` values are an
 * assignment, not recorded fact — only Igor and Halina are documented elsewhere
 * in the repo (app/card/people.ts). Correct these before launch.
 */
export const TEAM: TeamMember[] = [
  { name: 'Igor Ulasenka', department: 'Leadership', photo: '/images/team/igor-ulasenka.webp' },
  { name: 'Halina Drankovich', department: 'Leadership', photo: '/images/team/halina-drankovich.webp' },
  { name: 'Aleh Barzavets', department: 'Engineering', photo: '/images/team/aleh-barzavets.webp' },
  { name: 'Alexandr Grinkevich', department: 'Engineering', photo: '/images/team/alexandr-grinkevich.webp' },
  { name: 'Amalik Baghdasaryan', department: 'Engineering', photo: '/images/team/amalik-baghdasaryan.webp' },
  { name: 'Artyom Skryba', department: 'Engineering', photo: '/images/team/artyom-skryba.webp' },
  { name: 'Dmitry Spiridonov', department: 'Engineering', photo: '/images/team/dmitry-spiridonov.webp' },
  { name: 'Dzmitru Turok', department: 'Engineering', photo: '/images/team/dzmitru-turok.webp' },
  { name: 'Hovhannes Shitikyan', department: 'Engineering', photo: '/images/team/hovhannes-shitikyan.webp' },
  { name: 'Illia Otroshko', department: 'Engineering', photo: '/images/team/illia-otroshko.webp' },
  { name: 'Ivan Volkau', department: 'Engineering', photo: '/images/team/ivan-volkau.webp' },
  { name: 'Konstantin Popov', department: 'Engineering', photo: '/images/team/konstantin-popov.webp' },
  { name: 'Mate Managadze', department: 'Engineering', photo: '/images/team/mate-managadze.webp' },
  { name: 'Muzammil Ahmad Shakeel', department: 'Engineering', photo: '/images/team/muzammil-ahmad-shakeel.webp' },
  { name: 'Oleg Polyudov', department: 'Engineering', photo: '/images/team/oleg-polyudov.webp' },
  { name: 'Saqib Liaquat', department: 'Engineering', photo: '/images/team/saqib-liaquat.webp' },
  { name: 'Sergey Dvoezhonov', department: 'Engineering', photo: '/images/team/sergey-dvoezhonov.webp' },
  { name: 'Viktor Ivanov', department: 'Engineering', photo: '/images/team/viktor-ivanov.webp' },
  { name: 'Aksana Vaitsekhovich', department: 'Marketing', photo: '/images/team/aksana-vaitsekhovich.webp' },
  { name: 'Anastasia Lavrenova', department: 'Marketing', photo: '/images/team/anastasia-lavrenova.webp' },
  { name: 'Ekaterina Chertkova', department: 'Marketing', photo: '/images/team/ekaterina-chertkova.webp' },
  { name: 'Jocelle Pizarra', department: 'Marketing', photo: '/images/team/jocelle-pizarra.webp' },
  { name: 'Nastassia Pashkevich', department: 'Marketing', photo: '/images/team/nastassia-pashkevich.webp' },
  { name: 'Elmira Gahverdieva', department: 'Design', photo: '/images/team/elmira-gahverdieva.webp' },
  { name: 'Nino Shulaia', department: 'Design', photo: '/images/team/nino-shulaia.webp' },
  { name: 'Galina Gahverdieva', department: 'Operations', photo: '/images/team/galina-gahverdieva.webp' },
]

/* ── Shared ──────────────────────────────────────────────────────────────── */

export const CAREERS_EMAIL = 'hello@syntecho.com'

/** `mailto:` for a specific role, or the generic one when no title is given. */
export function applyMailto(roleTitle?: string) {
  const subject = roleTitle
    ? `Application — ${roleTitle}`
    : 'Working with Syntecho'
  return `mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(subject)}`
}
