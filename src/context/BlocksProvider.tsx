import { useCallback, useEffect, useMemo, useReducer } from 'react'
import type { ReactNode } from 'react'
import { initialBlocks } from '../app/initialState'
import type { Block, BlockType } from '../types/blocks'
import { createId } from '../utils/id'
import { arrayMove } from '../utils/dnd'
import { BlocksContext, type BlocksContextValue } from './BlocksContext'
import { writeJsonToLocalStorage ,readJsonFromLocalStorage } from '../hooks/useLocalStorage'

const STORAGE_KEY = import.meta.env.VITE_STORAGE_KEY

type BlocksState = {
  blocks: Block[]
}

type BlocksAction =
  | { type: 'ADD_BLOCK'; block: Block }
  | { type: 'UPDATE_BLOCK'; id: string; patch: Record<string, unknown> }
  | { type: 'DELETE_BLOCK'; id: string }
  | { type: 'MOVE_BLOCK'; activeId: string; overId: string }
  | { type: 'SET_ALL'; blocks: Block[] }

function blocksReducer(state: BlocksState, action: BlocksAction): BlocksState {
  switch (action.type) {
    case 'ADD_BLOCK': {
      return { blocks: [...state.blocks, action.block] }
    }
    case 'UPDATE_BLOCK': {
      const next = state.blocks.map((b) => {
        if (b.id !== action.id) return b
        return { ...b, data: { ...b.data, ...action.patch } } as Block
      })
      return { blocks: next }
    }
    case 'DELETE_BLOCK': {
      return { blocks: state.blocks.filter((b) => b.id !== action.id) }
    }
    case 'MOVE_BLOCK': {
      if (action.activeId === action.overId) return state
      const from = state.blocks.findIndex((b) => b.id === action.activeId)
      const to = state.blocks.findIndex((b) => b.id === action.overId)
      if (from < 0 || to < 0) return state
      return { blocks: arrayMove(state.blocks, from, to) }
    }
    case 'SET_ALL': {
      return { blocks: action.blocks }
    }
  }
}

function createDefaultBlock(type: BlockType): Block {
  if (type === 'text') return { id: createId('txt'), type, data: { text: '' } }
  if (type === 'image') return { id: createId('img'), type, data: { src: null, alt: '' } }
  return { id: createId('btn'), type, data: { label: 'Click me', color: '#2563eb' } }
}

function initState(): BlocksState {
  const stored = typeof window !== 'undefined' ? readJsonFromLocalStorage<Block[]>(STORAGE_KEY) : null
  if (stored && Array.isArray(stored)) return { blocks: stored }
  return { blocks: initialBlocks }
}

export function BlocksProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(blocksReducer, undefined, initState)

  useEffect(() => {
    writeJsonToLocalStorage(STORAGE_KEY, state.blocks)
  }, [state.blocks])

  const addBlock = useCallback((type: BlockType) => {
    dispatch({ type: 'ADD_BLOCK', block: createDefaultBlock(type) })
  }, [])

  const updateBlock = useCallback((id: string, patch: Record<string, unknown>) => {
    dispatch({ type: 'UPDATE_BLOCK', id, patch })
  }, [])

  const deleteBlock = useCallback((id: string) => {
    dispatch({ type: 'DELETE_BLOCK', id })
  }, [])

  const moveBlock = useCallback((activeId: string, overId: string) => {
    dispatch({ type: 'MOVE_BLOCK', activeId, overId })
  }, [])

  const saveNow = useCallback(() => {
    writeJsonToLocalStorage(STORAGE_KEY, state.blocks)
  }, [state.blocks])

  const value = useMemo<BlocksContextValue>(
    () => ({
      blocks: state.blocks,
      addBlock,
      updateBlock,
      deleteBlock,
      moveBlock,
      saveNow,
    }),
    [addBlock, deleteBlock, moveBlock, saveNow, state.blocks, updateBlock],
  )

  return <BlocksContext.Provider value={value}>{children}</BlocksContext.Provider>
}
