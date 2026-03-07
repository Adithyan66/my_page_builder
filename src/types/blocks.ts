export type BlockType = 'text' | 'image' | 'button'

export type Block =
    | {
        id: string
        type: 'text'
        data: { text: string }
    }
    | {
        id: string
        type: 'image'
        data: { src: string | null; alt: string }
    }
    | {
        id: string
        type: 'button'
        data: { label: string; color: string }
    }

export type BlockByType<T extends BlockType> = Extract<Block, { type: T }>
