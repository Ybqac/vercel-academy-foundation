import type { Metadata } from 'next';
import {
  Clients,
  ContactCta,
  Hero,
  loadHomePage,
  Services,
  Stats,
  Testimonials,
} from './_components/home-sections';

export const metadata: Metadata = {
  description:
    'ACME designs and builds software, cloud, and data products for teams worldwide.',
  alternates: { canonical: '/' },
};

export default async function HomePage() {
  const [stats, services, testimonials, clients] = await loadHomePage();

  return (
    <main className="flex flex-col gap-20">
      <Hero />
      <Stats stats={stats} />
      <Services services={services} />
      <Testimonials testimonials={testimonials} />
      <Clients clients={clients} />
      <ContactCta />
    </main>
  );
}
