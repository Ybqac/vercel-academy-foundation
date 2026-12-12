import { fetchCompanyStats, fetchTeamMembers } from '@repo/api/brand';
import { PageHeader } from '@repo/ui/components/page-header';
import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'About',
  description: 'Who ACME is, the numbers behind the company, and the team.',
  alternates: { canonical: '/about' },
};

const VALUES = [
  {
    title: 'Ship in the open',
    description:
      'We show work early, write decisions down, and keep customers in the loop.',
  },
  {
    title: 'Own the outcome',
    description:
      'A launch is not the finish. We stay for reliability, support, and the next version.',
  },
  {
    title: 'Keep it simple',
    description:
      'We prefer a smaller system that the team can operate over a clever one they cannot.',
  },
];

export default async function AboutPage() {
  const [stats, team] = await Promise.all([
    fetchCompanyStats(),
    fetchTeamMembers(6),
  ]);

  return (
    <main className="flex flex-col gap-16">
      <PageHeader
        description="ACME is a product studio. We design, build, and run software for companies that need a partner, not a slide deck."
        title="About ACME"
      />
      <section className="grid gap-4 md:grid-cols-3">
        {VALUES.map((value) => (
          <article className="rounded-lg border p-5" key={value.title}>
            <h2 className="font-medium text-lg">{value.title}</h2>
            <p className="mt-2 text-muted-foreground text-sm">
              {value.description}
            </p>
          </article>
        ))}
      </section>
      <section className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <Stat
          label="People"
          value={stats.employeeCount.toLocaleString('en-US')}
        />
        <Stat
          label="Years"
          value={stats.yearsInBusiness.toLocaleString('en-US')}
        />
        <Stat
          label="Satisfaction"
          value={`${stats.satisfactionRate.toFixed(1)}%`}
        />
      </section>
      <section className="flex flex-col gap-6">
        <h2 className="font-semibold text-2xl tracking-tight">Team</h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {team.map((member) => (
            <li className="flex gap-4 rounded-lg border p-5" key={member.id}>
              <Image
                alt=""
                className="size-16 rounded-full object-cover"
                height={64}
                src={member.avatar}
                width={64}
              />
              <div className="flex flex-col gap-1">
                <p className="font-medium">{member.name}</p>
                <p className="text-muted-foreground text-sm">
                  {member.role} · {member.department}
                </p>
                <p className="text-muted-foreground text-sm">{member.bio}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border p-4">
      <p className="font-semibold text-2xl tabular-nums">{value}</p>
      <p className="text-muted-foreground text-sm">{label}</p>
    </div>
  );
}
