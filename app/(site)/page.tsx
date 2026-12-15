import { SmoothScroll } from '@/components/home-v2/kit';
import { Hero, Testimonials, Problem, Solution, Industries, Faq, Closing } from '@/components/home-v2/sections';
import { ServicesRail, ProcessRail } from '@/components/home-v2/rails';
// Rebuild trigger — deploy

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
  return (
    <div className="hv2">
      <SmoothScroll />
      {/* Offer → proof → pain → fix → what we build → who for → how → answers → ask */}
      <Hero />
      <Testimonials />
      <Problem />
      <Solution />
      <ServicesRail />
      <Industries />
      <ProcessRail />
      <Faq />
      <Closing />
    </div>
  );
}
