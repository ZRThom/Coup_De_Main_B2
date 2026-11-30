'use client'

import { useState } from 'react'
import { createMission } from '@/app/missions/actions'

const inputClassName = 'mt-1 block w-full rounded-lg border border-border bg-white px-3 py-2.5 text-black placeholder:text-gray-500 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20'

export default function MissionForm() {
  const [startAtOffset, setStartAtOffset] = useState('0')
  const [endAtOffset, setEndAtOffset] = useState('0')

  function updateOffset(value: string, setOffset: (offset: string) => void) {
    if (value) setOffset(String(new Date(value).getTimezoneOffset()))
  }

  return (
    <form action={createMission} className="space-y-5 rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8">
      <label className="block">
        <span className="text-sm font-semibold">Titre</span>
        <input className={inputClassName} name="title" type="text" maxLength={160} placeholder="Ex. : Collecte au parc" required />
      </label>

      <label className="block">
        <span className="text-sm font-semibold">Lieu</span>
        <input className={inputClassName} name="location" type="text" maxLength={200} placeholder="Ex. : Parc de la Tête d'Or" required />
      </label>

      <label className="block">
        <span className="text-sm font-semibold">Description <span className="font-normal text-foreground/70">(facultatif)</span></span>
        <textarea className={`${inputClassName} min-h-28 resize-y`} name="description" maxLength={2000} placeholder="Décris la mission et ce que les membres devront faire." />
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-semibold">Date et heure de début</span>
          <input className={inputClassName} name="startAt" type="datetime-local" onChange={(event) => updateOffset(event.target.value, setStartAtOffset)} required />
          <input name="startAtOffset" type="hidden" value={startAtOffset} readOnly />
        </label>
        <label className="block">
          <span className="text-sm font-semibold">Date et heure de fin</span>
          <input className={inputClassName} name="endAt" type="datetime-local" onChange={(event) => updateOffset(event.target.value, setEndAtOffset)} required />
          <input name="endAtOffset" type="hidden" value={endAtOffset} readOnly />
        </label>
      </div>

      <label className="block">
        <span className="text-sm font-semibold">Nombre maximum de membres</span>
        <input className={inputClassName} name="maxMembers" type="number" min="1" step="1" placeholder="Ex. : 10" required />
      </label>

      <button type="submit" className="w-full cursor-pointer rounded-lg bg-primary px-4 py-3 font-semibold text-white transition hover:opacity-90">
        Créer la mission
      </button>
    </form>
  )
}
