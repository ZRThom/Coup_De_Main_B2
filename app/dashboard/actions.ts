'use server'

import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { Prisma } from '@/app/generated/prisma/client'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function registerForMission(formData: FormData) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect('/login')

  const missionIdValue = formData.get('missionId')
  const missionId = typeof missionIdValue === 'string' ? missionIdValue.trim() : ''
  if (!missionId) redirect('/dashboard?registration=not-found')

  let result: 'registered' | 'not-found' | 'own-mission' | 'already-registered' | 'full'

  try {
    result = await prisma.$transaction(async (transaction) => {
      const mission = await transaction.mission.findUnique({
        where: { id: missionId },
        select: { id: true, userId: true, maxMembers: true },
      })

      if (!mission) return 'not-found'
      if (mission.userId === session.user.id) return 'own-mission'

      const existingRegistration = await transaction.missionRegistration.findUnique({
        where: {
          missionId_userId: {
            missionId,
            userId: session.user.id,
          },
        },
        select: { id: true },
      })
      if (existingRegistration) return 'already-registered'

      const registrationCount = await transaction.missionRegistration.count({
        where: { missionId },
      })
      if (registrationCount >= mission.maxMembers) return 'full'

      await transaction.missionRegistration.create({
        data: { missionId, userId: session.user.id },
      })

      return 'registered'
    }, { isolationLevel: 'Serializable' })
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2002') redirect('/dashboard?registration=already-registered')
      if (error.code === 'P2034') redirect('/dashboard?registration=retry')
    }
    throw error
  }

  if (result !== 'registered') redirect(`/dashboard?registration=${result}`)

  revalidatePath('/dashboard')
  revalidatePath('/missions')
  redirect('/dashboard?registration=success')
}
