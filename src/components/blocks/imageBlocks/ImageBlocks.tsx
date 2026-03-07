import { memo, useCallback } from 'react'
import type { BlockByType } from '../../../types/blocks' 
import { Input } from '../../UI/Input'
import { Button } from '../../UI/Button'

type Props = {
  block: BlockByType<'image'>
  onUpdate: (patch: Record<string, unknown>) => void
}

export const ImageBlock = memo(function ImageBlock({ block, onUpdate }: Props) {
  const onPickFile = useCallback(
    (file: File) => {
      const reader = new FileReader()
      reader.onload = () => {
        const result = typeof reader.result === 'string' ? reader.result : null
        onUpdate({ src: result })
      }
      reader.readAsDataURL(file)
    },
    [onUpdate],
  )

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <input
          className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-sky-500 file:px-3 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-sky-600"
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) onPickFile(file)
          }}
        />
        <Button
          className="shrink-0"
          variant="danger"
          onClick={() => onUpdate({ src: null })}
          disabled={!block.data.src}
          title="Remove image"
        >
          Clear
        </Button>
      </div>

      <div className="space-y-2">
        <div className="text-xs font-medium text-slate-600">Alt text</div>
        <Input
          value={block.data.alt}
          placeholder="Describe the image…"
          onChange={(e) => onUpdate({ alt: e.target.value })}
        />
      </div>

      <div className="rounded-lg border border-sky-200 bg-slate-50/50 p-3">
        {block.data.src ? (
          <img
            src={block.data.src}
            alt={block.data.alt}
            className="max-h-[240px] w-full rounded-md object-contain sm:max-h-[320px]"
          />
        ) : (
          <div className="py-12 text-center text-sm text-slate-500">Upload an image to preview here.</div>
        )}
      </div>
    </div>
  )
})

