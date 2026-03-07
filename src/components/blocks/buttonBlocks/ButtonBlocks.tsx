import { memo, useEffect, useRef, useState } from 'react'
import type { BlockByType } from '../../../types/blocks'
import { Input } from '../../UI/Input'

type Props = {
  block: BlockByType<'button'>
  onUpdate: (patch: Record<string, unknown>) => void
}

export const ButtonBlock = memo(function ButtonBlock({ block, onUpdate }: Props) {
  const [label, setLabel] = useState(() => block.data.label)
  const [color, setColor] = useState(() => block.data.color)
  const isFirst = useRef(true)

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false
      return
    }
    const t = window.setTimeout(() => onUpdate({ label, color }), 200)
    return () => window.clearTimeout(t)
  }, [color, label, onUpdate])

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-2">
          <div className="text-xs font-medium text-slate-600">Label</div>
          <Input
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            onBlur={() => onUpdate({ label })}
          />
        </div>
        <div className="space-y-2">
          <div className="text-xs font-medium text-slate-600">Background</div>
          <div className="flex items-center gap-2">
            <input
              className="h-10 w-12 cursor-pointer rounded-md border border-sky-200 bg-white p-1"
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              aria-label="Pick button color"
            />
            <Input value={color} onChange={(e) => setColor(e.target.value)} onBlur={() => onUpdate({ color })} />
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-sky-200 bg-slate-50/50 p-4">
        <button
          type="button"
          className="rounded-md px-4 py-2 text-sm font-medium text-white"
          style={{ backgroundColor: color }}
        >
          {label || 'Button'}
        </button>
      </div>
    </div>
  )
})

