import { type ContactInfo, fetchContactInfo } from '@repo/api/brand';
import { PageHeader } from '@repo/ui/components/page-header';
import type { Metadata } from 'next';
import { ContactForm } from './contact-form';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Email, phone, hours, and a form for reaching ACME.',
  alternates: { canonical: '/contact' },
};

const DAY_LABEL: Record<string, string> = {
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday',
  friday: 'Friday',
  saturday: 'Saturday',
  sunday: 'Sunday',
};

export default async function ContactPage() {
  const contact = await fetchContactInfo();
  const { address } = contact;

  return (
    <main className="flex flex-col gap-10">
      <PageHeader
        description="Send a note about a project, or use the details below."
        title="Contact us"
      />
      <div className="grid gap-10 lg:grid-cols-2">
        <section className="flex flex-col gap-6">
          <div>
            <h2 className="font-medium">Office</h2>
            <p className="mt-2 text-muted-foreground text-sm">
              {address.street}, {address.city}, {address.state}{' '}
              {address.zipCode}, {address.country}
            </p>
          </div>
          <div>
            <h2 className="font-medium">Reach us</h2>
            <p className="mt-2 text-sm">
              <a
                className="underline underline-offset-4"
                href={`mailto:${contact.email}`}
              >
                {contact.email}
              </a>
            </p>
            <p className="text-sm">{contact.phone}</p>
          </div>
          <Hours hours={contact.businessHours} />
          <SocialLinks social={contact.socialMedia} />
        </section>
        <ContactForm />
      </div>
    </main>
  );
}

function Hours({ hours }: { hours: ContactInfo['businessHours'] }) {
  return (
    <div>
      <h2 className="font-medium">Hours</h2>
      <ul className="mt-2 flex flex-col gap-1 text-sm">
        {Object.entries(hours).map(([day, value]) => (
          <li className="flex justify-between gap-4" key={day}>
            <span>{DAY_LABEL[day] ?? day}</span>
            <span className="text-muted-foreground">{formatHours(value)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialLinks({ social }: { social: ContactInfo['socialMedia'] }) {
  const links = Object.entries(social).flatMap(([name, url]) =>
    url ? [{ name, url }] : []
  );

  if (links.length === 0) {
    return null;
  }

  return (
    <div>
      <h2 className="font-medium">Social</h2>
      <ul className="mt-2 flex flex-wrap gap-3 text-sm">
        {links.map((link) => (
          <li key={link.name}>
            <a
              className="capitalize underline underline-offset-4"
              href={link.url}
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function formatHours(value: ContactInfo['businessHours'][string]) {
  if (value === 'closed') {
    return 'Closed';
  }

  return `${value.open}–${value.close}`;
}
