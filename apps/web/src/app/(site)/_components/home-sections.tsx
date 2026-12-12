import {
  type Client,
  type CompanyStats,
  fetchClients,
  fetchCompanyStats,
  fetchServices,
  fetchTestimonials,
  type Service,
  type Testimonial,
} from '@repo/api/brand';
import Image from 'next/image';
import Link from 'next/link';

const STAT_LABELS = [
  ['employeeCount', 'Employees'],
  ['projectsCompleted', 'Projects'],
  ['clientCount', 'Clients'],
  ['countriesServed', 'Countries'],
  ['yearsInBusiness', 'Years'],
] as const;

const PERIOD_LABEL = {
  monthly: '/ month',
  yearly: '/ year',
  'one-time': 'one-time',
} as const;

export function loadHomePage() {
  return Promise.all([
    fetchCompanyStats(),
    fetchServices(),
    fetchTestimonials(3),
    fetchClients(6, true),
  ]);
}

export function Hero() {
  return (
    <section className="flex flex-col gap-6 border-b py-8">
      <p className="font-medium text-muted-foreground text-sm">
        ACME Corporation
      </p>
      <h1 className="max-w-3xl font-bold text-4xl tracking-tight sm:text-5xl">
        Software, cloud, and design for teams that ship.
      </h1>
      <p className="max-w-2xl text-lg text-muted-foreground">
        We help companies launch products, modernize platforms, and keep them
        reliable after release.
      </p>
      <Link
        className="inline-flex h-10 w-fit items-center rounded-md bg-primary px-6 font-medium text-primary-foreground text-sm"
        href="/contact"
      >
        Contact us
      </Link>
    </section>
  );
}

export function Stats({ stats }: { stats: CompanyStats }) {
  return (
    <section className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {STAT_LABELS.map(([key, label]) => (
        <div className="rounded-lg border p-4" key={key}>
          <p className="font-semibold text-2xl tabular-nums">
            {stats[key].toLocaleString('en-US')}
          </p>
          <p className="text-muted-foreground text-sm">{label}</p>
        </div>
      ))}
      <div className="rounded-lg border p-4">
        <p className="font-semibold text-2xl tabular-nums">
          {stats.satisfactionRate.toFixed(1)}%
        </p>
        <p className="text-muted-foreground text-sm">Satisfaction</p>
      </div>
    </section>
  );
}

export function Services({ services }: { services: Service[] }) {
  return (
    <section className="flex flex-col gap-6">
      <h2 className="font-semibold text-2xl tracking-tight">Services</h2>
      <ul className="grid gap-4 md:grid-cols-2">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </ul>
    </section>
  );
}

function ServiceCard({ service }: { service: Service }) {
  return (
    <li className="flex flex-col gap-3 rounded-lg border p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-medium text-lg">
          <span aria-hidden className="mr-2">
            {service.icon}
          </span>
          {service.name}
        </h3>
        {service.popular ? (
          <span className="shrink-0 rounded-full bg-primary px-2 py-0.5 text-primary-foreground text-xs">
            Popular
          </span>
        ) : null}
      </div>
      <p className="text-muted-foreground text-sm">{service.description}</p>
      {service.price ? (
        <p className="font-medium text-sm">
          {formatPrice(service.price.amount, service.price.currency)}{' '}
          <span className="font-normal text-muted-foreground">
            {PERIOD_LABEL[service.price.period ?? 'one-time']}
          </span>
        </p>
      ) : null}
    </li>
  );
}

export function Testimonials({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section className="flex flex-col gap-6">
      <h2 className="font-semibold text-2xl tracking-tight">
        What clients say
      </h2>
      <ul className="grid gap-4 lg:grid-cols-3">
        {testimonials.map((item) => (
          <li
            className="flex flex-col gap-4 rounded-lg border p-5"
            key={item.id}
          >
            <p className="text-sm">{item.content}</p>
            <div className="mt-auto flex items-center gap-3">
              <Image
                alt=""
                className="size-10 rounded-full object-cover"
                height={40}
                src={item.author.avatar}
                width={40}
              />
              <div>
                <p className="font-medium text-sm">{item.author.name}</p>
                <p className="text-muted-foreground text-xs">
                  {item.author.role}, {item.author.company}
                </p>
              </div>
            </div>
            <p className="text-muted-foreground text-xs">
              {item.rating.toFixed(1)} / 5
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Clients({ clients }: { clients: Client[] }) {
  if (clients.length === 0) {
    return null;
  }

  return (
    <section className="flex flex-col gap-6">
      <h2 className="font-semibold text-2xl tracking-tight">
        Selected clients
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {clients.map((client) => (
          <li className="rounded-lg border p-5" key={client.id}>
            <p className="font-medium">{client.name}</p>
            <p className="mt-2 text-muted-foreground text-sm">
              {client.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ContactCta() {
  return (
    <section className="flex flex-col gap-3 border-t py-8">
      <h2 className="font-semibold text-2xl tracking-tight">Work with ACME</h2>
      <p className="max-w-2xl text-muted-foreground">
        Tell us about the product, the timeline, and the team.
      </p>
      <Link
        className="w-fit font-medium underline underline-offset-4"
        href="/contact"
      >
        Contact us
      </Link>
    </section>
  );
}

function formatPrice(amount: number, currency: string) {
  return new Intl.NumberFormat('en-US', {
    currency,
    maximumFractionDigits: 0,
    style: 'currency',
  }).format(amount);
}
