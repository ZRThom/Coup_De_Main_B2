import Link from 'next/link'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import Container from '@/components/layout/Container'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect('/login')

  const missions = await prisma.mission.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return (
    <main className="py-10 sm:py-14">
      <Container>
        <Link href="/main" className="text-sm font-medium text-primary hover:underline">
          ← Retour à mon espace
        </Link>
        <h1 className="mt-5 font-sans text-4xl font-bold sm:text-5xl">Tableau de bord</h1>
        <p className="mt-2 text-foreground/70">Découvre les missions proposées par la communauté.</p>

        <section aria-labelledby="all-missions-title" className="mt-8">
          <h2 id="all-missions-title" className="mb-4 text-2xl font-bold">Toutes les missions</h2>
          {missions.length === 0 ? (
            <p className="rounded-2xl border border-border p-8 text-center text-foreground/70">
              Aucune mission n’a encore été publiée.
            </p>
          ) : (
            <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {missions.map((mission) => (
                <li key={mission.id} className="rounded-2xl border border-border bg-surface p-5">
                  <h3 className="text-xl font-bold">{mission.title}</h3>
                  <p className="mt-1 text-foreground/70">{mission.location}</p>
                  {mission.description && <p className="mt-3 whitespace-pre-wrap">{mission.description}</p>}
                  <p className="mt-3">Du {mission.startAt.toLocaleString('fr-FR')}</p>
                  <p>Au {mission.endAt.toLocaleString('fr-FR')}</p>
                  <p className="mt-2 font-semibold">Maximum : {mission.maxMembers} membres</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </Container>
    </main>
  )
}
