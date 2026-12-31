import SiteHeader from '@/components/SiteHeader';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import About from '@/components/About';
import Work from '@/components/Work';
import Services from '@/components/Services';
import Stack from '@/components/Stack';
import Process from '@/components/Process';
import Testimonials from '@/components/Testimonials';
import Pricing from '@/components/Pricing';
import Faq from '@/components/Faq';
import FinalCta from '@/components/FinalCta';
import SiteFooter from '@/components/SiteFooter';
import ProjectDialog from '@/components/ProjectDialog';
import SiteEffects from '@/components/SiteEffects';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  url: 'https://hassif-abdulgafar.pages.dev/',
  name: 'Hassif Abdulgafar (Abdul) — Software Developer & Website Designer',
  description: 'Custom websites, high-converting landing pages and e-commerce stores for businesses.',
  slogan: 'I build websites that look expensive and sell like crazy.',
  email: 'hassifyinka@gmail.com',
  telephone: '+2349162113468',
  areaServed: 'Worldwide',
  priceRange: 'Custom quote',
  founder: {
    '@type': 'Person',
    name: 'Hassif Abdulgafar',
    alternateName: 'Abdul',
    jobTitle: 'Software Developer & Website Designer',
    knowsAbout: [
      'Website Design',
      'E-commerce',
      'Shopify',
      'WooCommerce',
      'React',
      'Next.js',
      'SEO',
      'Paystack',
      'Stripe',
    ],
  },
  sameAs: ['https://github.com/Emperor07-cyber'],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="scroll-progress" aria-hidden="true" />
      <SiteHeader />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Services />
        <Stack />
        <Process />
        <Testimonials />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
      <ProjectDialog />
      <SiteEffects />
    </>
  );
}
