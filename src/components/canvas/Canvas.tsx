import { DndContext, KeyboardSensor, PointerSensor, TouchSensor, closestCenter, useSensor, useSensors } from '@dnd-kit/core'
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { useCallback, useMemo } from 'react'
import { useBlocks } from '../../context/useBlocks'
import { BlockWrapper } from '../block/BlockWrapper'

export function Canvas() {
  const { blocks, moveBlock, deleteBlock, updateBlock } = useBlocks()

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  const ids = useMemo(() => blocks.map((b) => b.id), [blocks])
  const updateBlockById = useCallback((id: string, patch: Record<string, unknown>) => updateBlock(id, patch), [updateBlock])

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-sky-200/80 bg-white/80 p-3 shadow-sm sm:p-4">
        <div className="text-sm font-medium text-slate-700">Canvas</div>
        <div className="mt-1 text-xs text-slate-500">Drag blocks to reorder. Edit content inline.</div>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={(event) => {
          const activeId = String(event.active.id)
          const overId = event.over?.id ? String(event.over.id) : null
          if (!overId) return
          moveBlock(activeId, overId)
        }}
      >
        <SortableContext items={ids} strategy={verticalListSortingStrategy}>
          <div className="space-y-4">
            {blocks.length === 0 ? (
              <div className="rounded-xl border border-dashed border-sky-300/60 bg-gradient-to-br from-sky-50/50 to-pink-50/50 p-6 text-center text-sm text-slate-500 sm:p-10">
                Add a block from the sidebar to get started.
              </div>
            ) : (
              blocks.map((block) => (
                <BlockWrapper
                  key={block.id}
                  block={block}
                  onDelete={deleteBlock}
                  updateBlock={updateBlockById}
                />
              ))
            )}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  )
}

