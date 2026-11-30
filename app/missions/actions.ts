'use server'

import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

function getString(formData: FormData, key: string) {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

function parseLocalDateTime(value: string, offsetValue: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(value)
  const offset = Number(offsetValue)
  if (!match || !Number.isInteger(offset) || Math.abs(offset) > 840) return null

  const [, year, month, day, hour, minute] = match
  const timestamp = Date.UTC(Number(year), Number(month) - 1, Number(day), Number(hour), Number(minute))
    + offset * 60_000
  const date = new Date(timestamp)
  return Number.isNaN(date.getTime()) ? null : date
}

export async function createMission(formData: FormData) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect('/login')

  const title = getString(formData, 'title')
  const location = getString(formData, 'location')
  const description = getString(formData, 'description')
  const startAt = parseLocalDateTime(getString(formData, 'startAt'), getString(formData, 'startAtOffset'))
  const endAt = parseLocalDateTime(getString(formData, 'endAt'), getString(formData, 'endAtOffset'))
  const maxMembers = Number(getString(formData, 'maxMembers'))

  if (!title || !location) redirect('/missions?error=required')
  if (!startAt || !endAt || endAt <= startAt) redirect('/missions?error=dates')
  if (!Number.isInteger(maxMembers) || maxMembers < 1) redirect('/missions?error=members')

  await prisma.mission.create({
    data: {
      title,
      location,
      description: description || null,
      startAt,
      endAt,
      maxMembers,
      userId: session.user.id,
    },
  })

  revalidatePath('/missions')
  redirect('/missions?created=1')
}

export async function deleteMission(formData: FormData) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect('/login')

  const missionId = getString(formData, 'missionId')
  if (!missionId) return

  await prisma.mission.deleteMany({
    where: {
      id: missionId,
      userId: session.user.id,
    },
  })

  revalidatePath('/missions')
}
