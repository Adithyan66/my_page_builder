import { useContext } from 'react'
import { BlocksContext } from './BlocksContext'

export function useBlocks() {
  const ctx = useContext(BlocksContext)
  if (!ctx) throw new Error('useBlocks must be used within BlocksProvider')
  return ctx
}

