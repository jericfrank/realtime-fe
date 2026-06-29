import { useEffect, useRef, useState } from 'react'
import { useClientId } from './useClientId'

type Status = 'connecting' | 'connected' | 'error'
type Handlers = Record<string, (data: unknown) => void>

const SSE_URL = 'http://localhost:3001/events'

export function useSSE(handlers: Handlers) {
   const clientId = useClientId()
  const [status, setStatus] = useState<Status>('connecting')

  const handlersRef = useRef(handlers)
  handlersRef.current = handlers

  useEffect(() => {
    const es = new EventSource(`${SSE_URL}?clientId=${clientId}`)

    es.addEventListener('connected', (e) => {
      const payload = JSON.parse((e as MessageEvent).data)
      console.log('[connected] ', payload)
      setStatus('connected')
    })

    for (const eventName of Object.keys(handlers)) {
      es.addEventListener(eventName, (e) => {
        handlersRef.current[eventName]?.(JSON.parse((e as MessageEvent).data))
      })
    }

    es.onerror = () => setStatus('error')

    return () => es.close()
  }, [])

  return { status }
}
