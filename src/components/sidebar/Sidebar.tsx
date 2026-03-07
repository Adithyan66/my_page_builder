import { useBlocks } from '../../context/useBlocks'
import { Button } from '../UI/Button'

export function Sidebar() {
  const { addBlock } = useBlocks()

  return (
    <div className="sticky top-4 rounded-xl border border-sky-200/80 bg-white/90 p-4 shadow-lg shadow-sky-100/50 backdrop-blur sm:top-6">
      <div className="mb-4 bg-gradient-to-r from-sky-400 to-pink-400 bg-clip-text text-base font-semibold text-transparent sm:text-lg">
        My Page Builder
      </div>

      <div className="flex flex-wrap gap-2 sm:flex-col sm:flex-nowrap">
        <Button className="flex-1 sm:flex-none sm:w-full" variant="primary" onClick={() => addBlock('text')}>
          Add Text
        </Button>
        <Button className="flex-1 sm:flex-none sm:w-full" variant="primary" onClick={() => addBlock('image')}>
          Add Image
        </Button>
        <Button className="flex-1 sm:flex-none sm:w-full" variant="primary" onClick={() => addBlock('button')}>
          Add Button
        </Button>
      </div>

    </div>
  )
}

