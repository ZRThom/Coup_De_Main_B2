'use client'

import type { MouseEvent } from 'react'

export default function DeleteMissionButton() {
  function confirmDeletion(event: MouseEvent<HTMLButtonElement>) {
    if (!window.confirm('Supprimer cette mission définitivement ?')) {
      event.preventDefault()
    }
  }

  return (
    <button
      type="submit"
      onClick={confirmDeletion}
      className="cursor-pointer rounded-lg border border-red-500 px-4 py-2 font-semibold text-red-600 transition hover:bg-red-600 hover:text-white"
    >
      Supprimer
    </button>
  )
}
