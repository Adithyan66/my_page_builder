export function arrayMove<T>(array: readonly T[], from: number, to: number): T[] {
  const copy = array.slice()
  const [item] = copy.splice(from, 1)
  copy.splice(to, 0, item)
  return copy
}

