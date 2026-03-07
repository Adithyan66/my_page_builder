import { createContext } from 'react'
import type { Block, BlockType } from '../types/blocks'

export type BlocksContextValue = {
  blocks: Block[]
  addBlock: (type: BlockType) => void
  updateBlock: (id: string, patch: Record<string, unknown>) => void
  deleteBlock: (id: string) => void
  moveBlock: (activeId: string, overId: string) => void
  saveNow: () => void
}

export const BlocksContext = createContext<BlocksContextValue | null>(null)

