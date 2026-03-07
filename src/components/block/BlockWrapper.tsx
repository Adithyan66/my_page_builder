import { CSS } from '@dnd-kit/utilities'
import { useSortable } from '@dnd-kit/sortable'
import { memo } from 'react'
import type { CSSProperties } from 'react'
import type { Block } from '../../types/blocks'
import { Button } from '../UI/Button'
import { BlockFactory } from './BlockFactory'

type Props = {
  block: Block
  onDelete: (id: string) => void
  updateBlock: (id: string, patch: Record<string, unknown>) => void
}

const typeLabel: Record<Block['type'], string> = {
  text: 'Text',
  image: 'Image',
  button: 'Button',
}

export const BlockWrapper = memo(function BlockWrapper({ block, onDelete, updateBlock }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: block.id,
  })

  const style: CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`rounded-xl border border-sky-200/80 bg-white shadow-md backdrop-blur ${
        isDragging ? 'opacity-80 ring-2 ring-sky-400/60 shadow-sky-200/50' : ''
      }`}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-200/80 bg-gradient-to-r from-sky-50/80 to-pink-50/80 px-3 py-2.5 cursor-grab select-none active:cursor-grabbing sm:flex-nowrap sm:gap-3 sm:px-4 sm:py-3"
        {...attributes}
        {...listeners}
        title="Drag to reorder"
      >
        <div className="inline-flex min-w-0 items-center gap-2 rounded-md bg-white/80 px-2 py-1 text-xs font-medium text-slate-600 shadow-sm sm:px-3">
          <span className="truncate text-sm font-medium text-slate-700">{typeLabel[block.type]}</span>
        </div>
        <Button
          variant="secondary"
          onClick={(e) => {
            e.stopPropagation()
            e.nativeEvent.stopImmediatePropagation?.()
            onDelete(block.id)
          }}
          title="Delete"
          aria-label="Delete block"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5">
            <path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
            <line x1="10" y1="11" x2="10" y2="17" />
            <line x1="14" y1="11" x2="14" y2="17" />
          </svg>
        </Button>
      </div>
      <div className="p-3 sm:p-4">
        <BlockFactory block={block} updateBlock={updateBlock} />
      </div>
    </div>
  )
})

