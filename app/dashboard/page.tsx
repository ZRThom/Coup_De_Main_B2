import Link from 'next/link'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import Container from '@/components/layout/Container'
import { registerForMission } from './actions'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

type DashboardPageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

const registrationMessages: Record<string, string> = {
  success: 'Tu es inscrit à cette mission.',
  'already-registered': 'Tu es déjà inscrit à cette mission.',
  'own-mission': 'Tu ne peux pas t’inscrire à ta propre mission.',
  full: 'Cette mission a atteint sa capacité maximale.',
  'not-found': 'Cette mission est introuvable.',
  retry: 'La mission vient peut-être d’être complète. Actualise la page et réessaie.',
}

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect('/login')

  const params = await searchParams
  const registrationParam = params.registration
  const registrationStatus = Array.isArray(registrationParam) ? registrationParam[0] : registrationParam
  const missions = await prisma.mission.findMany({
    include: {
      owner: { select: { name: true } },
      _count: { select: { registrations: true } },
      registrations: {
        where: { userId: session.user.id },
        select: { id: true },
      },
    },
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

        {registrationStatus && registrationMessages[registrationStatus] && (
          <p role="status" className="mt-6 rounded-lg border border-border bg-surface p-3">
            {registrationMessages[registrationStatus]}
          </p>
        )}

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
                  <p className="mt-1 text-sm text-foreground/70">Hôte : {mission.owner.name}</p>
                  {mission.description && <p className="mt-3 whitespace-pre-wrap">{mission.description}</p>}
                  <p className="mt-3">Du {mission.startAt.toLocaleString('fr-FR')}</p>
                  <p>Au {mission.endAt.toLocaleString('fr-FR')}</p>
                  <p className="mt-2 font-semibold">Maximum : {mission.maxMembers} membres</p>
                  <p className="mt-1 text-sm text-foreground/70">
                    Inscrits : {mission._count.registrations} / {mission.maxMembers}
                  </p>
                  <div className="mt-5 flex min-h-10 items-center">
                    {mission.userId === session.user.id ? (
                      <span className="text-sm font-medium text-foreground/70">Ta mission</span>
                    ) : mission.registrations.length > 0 ? (
                      <button type="button" disabled className="cursor-not-allowed rounded-lg bg-gray-300 px-4 py-2 font-semibold text-gray-700">
                        Déjà inscrit
                      </button>
                    ) : mission._count.registrations >= mission.maxMembers ? (
                      <button type="button" disabled className="cursor-not-allowed rounded-lg bg-gray-300 px-4 py-2 font-semibold text-gray-700">
                        Mission complète
                      </button>
                    ) : (
                      <form action={registerForMission}>
                        <input type="hidden" name="missionId" value={mission.id} />
                        <button type="submit" className="cursor-pointer rounded-lg bg-primary px-4 py-2 font-semibold text-white transition hover:opacity-90">
                          S’inscrire
                        </button>
                      </form>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </Container>
    </main>
  )
}
