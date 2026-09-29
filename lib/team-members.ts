export interface TeamCertificate {
  provider: string
  name: string
  issuer?: string
  year?: string
  credentialUrl?: string
}

export interface TeamMember {
  name: string
  role: string
  yearsOfExperience: string
  linkedinUrl: string
  image?: string
  imageObjectPosition?: string
  certifications: TeamCertificate[]
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Halina Drankovich',
    role: 'CEO & Lead of HR Department / Founder',
    yearsOfExperience: '10',
    linkedinUrl: 'https://www.linkedin.com/in/halina-drankovich-620a7186/',
    image: '/images/team/halina-drankovich.webp',
    certifications: [
      { provider: 'HR', name: 'HR certification' },
      { provider: 'MBA', name: 'Marketing Bachelor Degree' },
    ],
  },
  {
    name: 'Sergey Dvoezhonov',
    role: 'Head of Technology / Founder',
    yearsOfExperience: '10',
    linkedinUrl: 'https://www.linkedin.com/in/sdvoezhonov/',
    image: '/images/team/sergey-dvoezhonov.webp',
    certifications: [],
  },
  {
    name: 'Artyom Skryba',
    role: 'Head of Delivery & Growth',
    yearsOfExperience: '10',
    linkedinUrl: 'https://www.linkedin.com/in/artyom-skryba',
    image: '/images/team/artyom-skryba.webp',
    certifications: [
      {
        provider: 'USAII',
        name: 'Certified Artificial Intelligence Scientist (CAIS™)',
        issuer: 'United States Artificial Intelligence Institute (USAII®)',
      },
      {
        provider: 'PSPO',
        name: 'Professional Scrum Product Owner I (PSPO I)',
        issuer: 'Scrum.org',
      },
      {
        provider: 'ITA',
        name: 'Business Analysis for IT',
        issuer: 'IT Academy',
      },
    ],
  },
  {
    name: 'Illia Otroshko',
    role: 'PM/Lead Web Dev',
    yearsOfExperience: '7',
    linkedinUrl: 'https://www.linkedin.com/in/illia-otroshko-52bb11194/',
    image: '/images/team/illia-otroshko.webp',
    certifications: [],
  },
  {
    name: 'Ivan Volkau',
    role: 'Marketing Lead',
    yearsOfExperience: '8+',
    linkedinUrl: 'https://www.linkedin.com/in/ivanvolkau/',
    image: '/images/team/ivan-volkau.webp',
    certifications: [
      {
        provider: 'APP',
        name: 'Mobile Marketing',
        issuer: 'Appbooster Academy',
      },
      {
        provider: 'GOOG',
        name: 'Dashboards and Reports with Google Data Studio Basic Course',
        issuer: 'Google Analytics Academy',
      },
    ],
  },
  {
    name: 'Aleh Barzavets',
    role: 'System Engineer',
    yearsOfExperience: '24',
    linkedinUrl: 'https://www.linkedin.com/in/alba-190216rb/',
    image: '/images/team/aleh-barzavets.webp',
    certifications: [],
  },
  {
    name: 'Hovhannes Shitikyan',
    role: 'Full-stack developer',
    yearsOfExperience: '10',
    linkedinUrl: 'https://www.linkedin.com/in/shitikyan/',
    image: '/images/team/hovhannes-shitikyan.webp',
    certifications: [],
  },
  {
    name: 'Aksana Vaitsekhovich',
    role: 'Web Developer',
    yearsOfExperience: '18',
    linkedinUrl: 'http://www.linkedin.com/in/aksana-804848187',
    image: '/images/team/aksana-vaitsekhovich.webp',
    certifications: [],
  },
  {
    name: 'Ekaterina Chertkova',
    role: 'QA Engineer',
    yearsOfExperience: '6',
    linkedinUrl: 'https://www.linkedin.com/in/ekaterina-chertkova-bba527206/',
    image: '/images/team/ekaterina-chertkova.webp',
    certifications: [
      {
        provider: 'SMS',
        name: 'Management Foundation',
        issuer: 'Stratoplan Management School',
      },
      {
        provider: 'QWAY',
        name: 'QA',
        issuer: 'QWay',
      },
    ],
  },
  {
    name: 'Anastasia Lavrenova',
    role: 'QA Engineer',
    yearsOfExperience: '5',
    linkedinUrl: 'https://www.linkedin.com/in/anastasiya-lavrenova-b4532a216/',
    image: '/images/team/anastasia-lavrenova.webp',
    certifications: [],
  },
  {
    name: 'Dmitry Spiridonov',
    role: 'Designer & AI creator',
    yearsOfExperience: '20',
    linkedinUrl: 'https://www.linkedin.com/in/dmitry-spiridonov-398511228/',
    image: '/images/team/dmitry-spiridonov.webp',
    certifications: [],
  },
  {
    name: 'Nino Shulaia',
    role: 'Designer Intern & AI creator',
    yearsOfExperience: '3',
    linkedinUrl: 'https://www.linkedin.com/in/nino-shulaia-b31696162/',
    image: '/images/team/nino-shulaia.webp',
    certifications: [
      {
        provider: 'UX',
        name: 'UX/UI Designer',
        issuer: 'Itlogia',
      },
    ],
  },
  {
    name: 'Konstantin Popov',
    role: 'Video Editor',
    yearsOfExperience: '9',
    linkedinUrl: 'https://www.linkedin.com/in/konstantin-popov-3b960a411/',
    image: '/images/team/konstantin-popov.webp',
    certifications: [],
  },
  {
    name: 'Oleg Polyudov',
    role: 'ODOO developer',
    yearsOfExperience: '7',
    linkedinUrl: 'https://www.linkedin.com/in/oleg-polyudov-79886a68/',
    image: '/images/team/oleg-polyudov.webp',
    certifications: [],
  },
  {
    name: 'Mate Managadze',
    role: 'ODOO developer',
    yearsOfExperience: '7+',
    linkedinUrl: 'https://www.linkedin.com/in/mate-managadze-91ba7a140/',
    image: '/images/team/mate-managadze.webp',
    certifications: [],
  },
  {
    name: 'Alexandr Grinkevich',
    role: 'Web Developer',
    yearsOfExperience: '5+',
    linkedinUrl: 'https://www.linkedin.com/in/alexandr-grinkevich-b3a3191b0/',
    image: '/images/team/alexandr-grinkevich.webp',
    certifications: [],
  },
  {
    name: 'Jocelle Pizarra',
    role: 'Content & SEO Specialist',
    yearsOfExperience: '9',
    linkedinUrl: 'https://www.linkedin.com/in/jocellepizarraph/',
    image: '/images/team/jocelle-pizarra.webp',
    certifications: [],
  },
  {
    name: 'Galina Gahverdieva',
    role: 'QA Engineer & AI creator',
    yearsOfExperience: '2',
    linkedinUrl: 'https://www.linkedin.com/in/галина-гахвердиева-872196352',
    image: '/images/team/galina-gahverdieva.webp',
    certifications: [],
  },
  {
    name: 'Amalik Baghdasaryan',
    role: 'Content Writer & SMM Specialist',
    yearsOfExperience: '6.5',
    linkedinUrl: 'http://linkedin.com/in/amalik-baghdasaryan',
    image: '/images/team/amalik-baghdasaryan.webp',
    certifications: [
      {
        provider: 'IBMI',
        name: 'Marketing Essentials',
        issuer: 'IBMI (International Business Management Institute), Berlin, Germany',
      },
      {
        provider: 'IIM',
        name: 'Content Writing Master Course',
        issuer: 'IIM SKILLS',
      },
      {
        provider: 'SEMR',
        name: 'SEO Crash Course with Brian Dean',
        issuer: 'Semrush Academy',
      },
      {
        provider: 'SEMR',
        name: 'Advanced Content Marketing with Brian Dean',
        issuer: 'Semrush Academy',
      },
      {
        provider: 'DREA',
        name: 'Social Media Marketing',
        issuer: "Dream's Marketing",
      },
    ],
  },
  {
    name: 'Saqib Liaquat',
    role: 'SEO Specialist',
    yearsOfExperience: '5',
    linkedinUrl: 'https://www.linkedin.com/in/saqibbalochh/',
    image: '/images/team/saqib-liaquat.webp',
    certifications: [
      { provider: 'SEMR', name: 'Backlink Management Exam', issuer: 'Semrush' },
      { provider: 'SEMR', name: 'Keyword Research Exam', issuer: 'Semrush' },
      { provider: 'SEMR', name: 'SEO Fundamentals Exam', issuer: 'Semrush' },
      {
        provider: 'SEMR',
        name: 'Advanced Content Marketing with Brian Dean',
        issuer: 'Semrush',
      },
      { provider: 'SEMR', name: 'Local SEO', issuer: 'Semrush' },
      {
        provider: 'SEMR',
        name: 'Backlink Management Course with Greg Gifford',
        issuer: 'Semrush',
      },
      {
        provider: 'SEMR',
        name: 'Navigating On-Page and Technical SEO: A Semrush Deep Dive',
        issuer: 'Semrush',
      },
      {
        provider: 'SEMR',
        name: 'Technical SEO course with Bastian Grimm',
        issuer: 'Semrush',
      },
      {
        provider: 'NEOD',
        name: 'Digital Marketing Expert Program',
        issuer: 'NeoDoc',
      },
    ],
  },
  {
    name: 'Nastassia Pashkevich',
    role: 'PM assistant',
    yearsOfExperience: '2',
    linkedinUrl: 'https://www.linkedin.com/in/nastassia-pashkevich-b76585383/',
    image: '/images/team/nastassia-pashkevich.webp',
    certifications: [],
  },
]
