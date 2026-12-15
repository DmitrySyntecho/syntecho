import { HomeV3 } from '@/components/home-v3/home';
// v2 (components/home-v2) is kept in the repo for comparison; v3 replaces it here.

export const metadata = {
  title: { absolute: 'Custom Software Development Company in USA | Syntecho' },
  description:
    'Discover a leading software development company in USA, dedicated to driving business growth through innovative solutions and expert services tailored to your needs.',
  keywords:
    'custom software development company, software development company, custom software development, software development services, software development agency',
  alternates: {
    canonical: 'https://www.syntecho.com',
  },
  openGraph: {
    title: 'Custom Software Development Company in USA | Syntecho',
    description:
      'Discover a leading software development company in USA, dedicated to driving business growth through innovative solutions and expert services tailored to your needs.',
    type: 'website',
    url: 'https://www.syntecho.com',
  },
};

export default function HomePage() {
  return <HomeV3 />;
}
