import { memo, useCallback } from 'react'
import type { Block } from '../../types/blocks'
import { TextBlock } from '../blocks/testBlocks/TextBlocks'
import { ImageBlock } from '../blocks/imageBlocks/ImageBlocks'
import { ButtonBlock } from '../blocks/buttonBlocks/ButtonBlocks'

type Props = {
  block: Block
  updateBlock: (id: string, patch: Record<string, unknown>) => void
}

export const BlockFactory = memo(function BlockFactory({ block, updateBlock }: Props) {
  const onUpdate = useCallback(
    (patch: Record<string, unknown>) => updateBlock(block.id, patch),
    [block.id, updateBlock],
  )

  if (block.type === 'text') return <TextBlock block={block} onUpdate={onUpdate} />
  if (block.type === 'image') return <ImageBlock block={block} onUpdate={onUpdate} />
  return <ButtonBlock block={block} onUpdate={onUpdate} />
})

