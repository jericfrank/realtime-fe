import { useState } from 'react'

export function useClientId(param = 'clientId'): string {
  return useState(() => {
    const params = new URLSearchParams(window.location.search)
    let id = params.get(param)
    if (!id) {
      id = crypto.randomUUID()
      params.set(param, id)
      window.history.replaceState(null, '', `?${params}`)
    }
    return id
  })[0]
}
