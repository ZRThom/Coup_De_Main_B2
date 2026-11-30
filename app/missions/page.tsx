import Link from 'next/link'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import Container from '@/components/layout/Container'
import MissionForm from '@/components/missions/MissionForm'
import DeleteMissionButton from '@/components/missions/DeleteMissionButton'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { deleteMission } from './actions'

type MissionsPageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

const errorMessages: Record<string, string> = {
  required: 'Le titre et le lieu sont obligatoires.',
  dates: 'Vérifie les dates : la fin doit être après le début.',
  members: 'Le nombre maximum de membres doit être un entier positif.',
}

export default async function MissionsPage({ searchParams }: MissionsPageProps) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect('/login')

  const params = await searchParams
  const errorParam = params.error
  const createdParam = params.created
  const error = Array.isArray(errorParam) ? errorParam[0] : errorParam
  const created = Array.isArray(createdParam) ? createdParam[0] : createdParam
  const missions = await prisma.mission.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <main className="py-10 sm:py-14">
      <Container>
        <Link href="/main" className="text-sm font-medium text-primary hover:underline">← Retour à mon espace</Link>
        <h1 className="mt-5 font-sans text-4xl font-bold sm:text-5xl">Préparer une mission</h1>
        <p className="mt-2 text-foreground/70">Renseigne les informations pour créer une mission.</p>

        {created && <p role="status" className="mt-6 rounded-lg border border-green-700/30 bg-green-50 p-3 text-green-800">La mission a bien été créée.</p>}
        {error && errorMessages[error] && <p role="alert" className="mt-6 rounded-lg border border-red-700/30 bg-red-50 p-3 text-red-800">{errorMessages[error]}</p>}

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-2">
          <section aria-labelledby="new-mission-title">
            <h2 id="new-mission-title" className="mb-4 text-2xl font-bold">Nouvelle mission</h2>
            <MissionForm />
          </section>

          <section aria-labelledby="my-missions-title">
            <h2 id="my-missions-title" className="mb-4 text-2xl font-bold">Mes missions</h2>
            {missions.length === 0 ? (
              <p className="rounded-2xl border border-border p-8 text-center text-foreground/70">Tu n’as pas encore créé de mission.</p>
            ) : (
              <ul className="space-y-4">
                {missions.map((mission) => (
                  <li key={mission.id} className="rounded-2xl border border-border bg-surface p-5">
                    <h3 className="text-xl font-bold">{mission.title}</h3>
                    <p className="mt-1 text-foreground/70">{mission.location}</p>
                    {mission.description && <p className="mt-3 whitespace-pre-wrap">{mission.description}</p>}
                    <p className="mt-3">Du {mission.startAt.toLocaleString('fr-FR')} au {mission.endAt.toLocaleString('fr-FR')}</p>
                    <p className="mt-1">Maximum : {mission.maxMembers} membres</p>
                    <form action={deleteMission} className="mt-5 flex justify-end">
                      <input type="hidden" name="missionId" value={mission.id} />
                      <DeleteMissionButton />
                    </form>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </Container>
    </main>
  )
}
