import { memo, useEffect, useRef, useState } from 'react'
import type { BlockByType } from '../../../types/blocks'

type Props = {
  block: BlockByType<'text'>
  onUpdate: (patch: Record<string, unknown>) => void
}

export const TextBlock = memo(function TextBlock({ block, onUpdate }: Props) {
  const [text, setText] = useState(() => block.data.text)
  const isFirst = useRef(true)

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false
      return
    }
    const t = window.setTimeout(() => {
      onUpdate({ text })
    }, 250)
    return () => window.clearTimeout(t)
  }, [onUpdate, text])

  return (
    <div className="space-y-2">
      <textarea
        className="min-h-[100px] w-full resize-y rounded-md border border-sky-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200 sm:min-h-[120px]"
        value={text}
        placeholder="Type your text…"
        onChange={(e) => setText(e.target.value)}
        onBlur={() => onUpdate({ text })}
      />
    </div>
  )
})

