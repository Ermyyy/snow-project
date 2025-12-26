export type TextColor = 'white' | 'black' | 'gold'

export type CardFormat = "portait" | "square"

export type PositionType = 'left' | 'center' | 'right'

export type CardState = {
    title: string
    message: string
    signature: string
    textColor: TextColor
    position: PositionType
    backgroundId: string
    format: CardFormat
}

export type Background = {
    id: string
    name: string
    style: string
}