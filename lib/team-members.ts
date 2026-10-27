export interface TeamCertificate {
  provider: string;
  name: string;
  tag?: string;
  issuer?: string;
  year?: string;
  credentialUrl?: string;
  image?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  yearsOfExperience: string;
  linkedinUrl?: string;
  image?: string;
  imageObjectPosition?: string;
  certifications: TeamCertificate[];
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Igor Ulasenka',
    role: 'CEO',
    yearsOfExperience: '10',
    linkedinUrl: 'https://www.linkedin.com/in/igor-ulasenka-221a5393/',
    image: '/images/team/igor-ulasenka.webp',
    certifications: [],
  },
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
        tag: 'AI',
        name: 'Certified Artificial Intelligence Scientist (CAIS™)',
        issuer: 'United States Artificial Intelligence Institute (USAII®)',
        image:
          '/images/team/certificates/Artem Skryba/Certified Artificial Intelligence Scientist (CAIS™) — United States Artificial Intelligence Institute (USAII®).webp',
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
        tag: 'Marketing',
        name: 'Mobile Marketing',
        issuer: 'Appbooster Academy',
        image: '/images/team/certificates/Ivan Volkau/Mobile Marketing — Appbooster Academy.webp',
      },
      {
        provider: 'GOOG',
        tag: 'Analytics',
        name: 'Dashboards and Reports with Google Data Studio Basic Course',
        issuer: 'Google Analytics Academy',
        image: '/images/team/certificates/Ivan Volkau/Dashboards and Reports with Google Data Studio.webp',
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
        tag: 'Management',
        name: 'Management Foundation',
        issuer: 'Stratoplan Management School',
        image:
          '/images/team/certificates/Ekaterina Chertkova/Management Foundation — Stratoplan Management School.webp',
      },
      {
        provider: 'QWAY',
        tag: 'QA',
        name: 'Foundations of Software Testing',
        issuer: 'QWay',
        image: '/images/team/certificates/Ekaterina Chertkova/QA — QWay.webp',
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
        tag: 'UI/UX',
        name: 'UX/UI Designer',
        issuer: 'Itlogia',
        image: '/images/team/certificates/Nino Shulaia/UX-UI Designer - Itlogia.webp',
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
        tag: 'Marketing',
        name: 'Marketing Essentials',
        issuer: 'IBMI (International Business Management Institute), Berlin, Germany',
        image:
          '/images/team/certificates/Amalik Baghdasaryan/Marketing Essentials — IBMI (International Business Management Institute), Berlin, Germany.webp',
      },
      {
        provider: 'IIM',
        tag: 'Content',
        name: 'Content Writing Master Course',
        issuer: 'IIM SKILLS',
        image: '/images/team/certificates/Amalik Baghdasaryan/Content Writing Master Course — IIM SKILLS.webp',
      },
      {
        provider: 'SEMR',
        tag: 'SEO',
        name: 'SEO Crash Course with Brian Dean',
        issuer: 'Semrush Academy',
        image: '/images/team/certificates/Amalik Baghdasaryan/SEO Crash Course with Brian Dean — Semrush Academy.webp',
      },
      {
        provider: 'SEMR',
        tag: 'Content',
        name: 'Advanced Content Marketing with Brian Dean',
        issuer: 'Semrush Academy',
        image:
          '/images/team/certificates/Amalik Baghdasaryan/Advanced Content Marketing with Brian Dean — Semrush Academy.webp',
      },
      {
        provider: 'DREA',
        tag: 'Social Media',
        name: 'Social Media Marketing',
        issuer: "Dream's Marketing",
        image: "/images/team/certificates/Amalik Baghdasaryan/Social Media Marketing — Dream's Marketing.webp",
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
      {
        provider: 'SEMR',
        tag: 'Backlinks',
        name: 'Backlink Management Exam',
        issuer: 'Semrush',
        image: '/images/team/certificates/Saqib Liaquat/Backlink Management Exam — Semrush.webp',
      },
      {
        provider: 'SEMR',
        tag: 'Keyword Research',
        name: 'Keyword Research Exam',
        issuer: 'Semrush',
        image: '/images/team/certificates/Saqib Liaquat/Keyword Research Exam — Semrush.webp',
      },
      {
        provider: 'SEMR',
        tag: 'SEO',
        name: 'SEO Fundamentals Exam',
        issuer: 'Semrush',
        image: '/images/team/certificates/Saqib Liaquat/SEO Fundamentals Exam — Semrush.webp',
      },
      {
        provider: 'SEMR',
        tag: 'Content',
        name: 'Advanced Content Marketing with Brian Dean',
        issuer: 'Semrush',
        image: '/images/team/certificates/Saqib Liaquat/Advanced Content Marketing with Brian Dean.webp',
      },
      {
        provider: 'SEMR',
        tag: 'Local SEO',
        name: 'Local SEO',
        issuer: 'Semrush',
        image: '/images/team/certificates/Saqib Liaquat/Local SEO Course with Greg Gifford.webp',
      },
      {
        provider: 'SEMR',
        tag: 'Backlinks',
        name: 'Backlink Management Course with Greg Gifford',
        issuer: 'Semrush',
        image: '/images/team/certificates/Saqib Liaquat/Backlink Management Course with Greg Gifford.webp',
      },
      {
        provider: 'SEMR',
        tag: 'Technical SEO',
        name: 'Navigating On-Page and Technical SEO: A Semrush Deep Dive',
        issuer: 'Semrush',
        image: '/images/team/certificates/Saqib Liaquat/Navigating OnPage and Technical SEO A Semrush Deep.webp',
      },
      {
        provider: 'SEMR',
        tag: 'Technical SEO',
        name: 'Technical SEO course with Bastian Grimm',
        issuer: 'Semrush',
        image: '/images/team/certificates/Saqib Liaquat/Technical SEO course with Bastian Grimm.webp',
      },
      {
        provider: 'NEOD',
        tag: 'Digital Marketing',
        name: 'Digital Marketing Expert Program',
        issuer: 'NeoDoc',
        image: '/images/team/certificates/Saqib Liaquat/Digital Marketing Expert Program — NeoDoc.webp',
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
];
