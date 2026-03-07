import { nanoid } from 'nanoid'

export function createId(prefix?: string) {
  const core = nanoid()
  return prefix ? `${prefix}_${core}` : core
}
