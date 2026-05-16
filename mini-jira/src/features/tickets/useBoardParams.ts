import { useSearchParams } from 'react-router-dom'
import type { Priority } from '../../lib/types'

const VALID_PRIORITIES = new Set<string>(['high', 'med', 'low'])

export function useBoardParams() {
  const [params, setParams] = useSearchParams()

  function set(key: string, value: string | undefined) {
    setParams(prev => {
      const next = new URLSearchParams(prev)
      if (value === undefined || value === '') {
        next.delete(key)
      } else {
        next.set(key, value)
      }
      return next
    }, { replace: true })
  }

  const rawPriority = params.get('priority') ?? ''

  return {
    q:          params.get('q')        ?? '',
    priority:   VALID_PRIORITIES.has(rawPriority) ? rawPriority as Priority : undefined,
    tagId:      params.get('tag')      ?? undefined,
    assigneeId: params.get('assignee') ?? undefined,
    set,
    clear: () => setParams({}, { replace: true }),
  }
}
