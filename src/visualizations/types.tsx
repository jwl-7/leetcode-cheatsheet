export type Value = string | number

export interface Pointer {
    label: string
    index: number
}

export interface Stat {
    label: string
    value: Value
}

// a labelled row of values, e.g. a queue or the output so far
export interface Strip {
    label: string
    values: Value[]
}

interface Frame {
    caption: string
    stats?: Stat[]
    strips?: Strip[]
}

export interface ArrayFrame extends Frame {
    // null is a slot with nothing in it yet
    values: (Value | null)[]
    pointers?: Pointer[]
    // first and last index, inclusive
    window?: [number, number]
    // indexes that make up the answer so far
    found?: number[]
}

export interface BarsFrame extends Frame {
    // ids follow a bar as it moves, so it slides to its new place
    bars: { id: number, value: number }[]
    active?: number[]
    sorted?: number[]
    // first and last index being worked on, the rest fades back
    range?: [number, number]
}

export interface ListFrame extends Frame {
    values: Value[]
    // where each node points. -1 and values.length are the nulls at either end
    next: number[]
    // same as next, for doubly linked lists
    prev?: number[]
    // keeps track of nodes when one is taken out and the rest move up
    ids?: number[]
    pointers?: Pointer[]
    found?: number[]
}

export interface StackFrame extends Frame {
    array: ArrayFrame
    // bottom first
    stack: { id: number, value: Value }[]
}

export interface GraphNode {
    id: string
    label: Value
    // small text next to the node, e.g. its distance
    note?: Value
    x: number
    y: number
}

export interface GraphEdge {
    from: string
    to: string
    label?: Value
    directed?: boolean
}

export interface GraphFrame extends Frame {
    nodes: GraphNode[]
    edges: GraphEdge[]
    active?: string
    waiting?: string[]
    visited?: string[]
    // edges by 'from-to'. without walked, it's every edge between visited nodes
    activeEdge?: string
    walked?: string[]
}

export interface GridFrame extends Frame {
    rows: number
    columns: number
    // ids follow a cell as it moves
    // plain cells are just text, for names and headings
    cells: { id: string, value: Value, row: number, column: number, plain?: boolean }[]
    active?: string[]
    found?: string[]
}

export interface BitsFrame extends Frame {
    // null keeps the row's space until its number shows up
    rows: { label: string, value: number | null }[]
    // bit positions, counted from the right
    active?: number[]
    // the row holding the answer
    found?: number
}

// every step up front as plain data, so stepping back and scrubbing are just an index change
interface Definition<View extends string, F extends Frame> {
    view: View
    goal: string
    build: () => F[]
    // for animations with lots of small steps
    stepMs?: number
}

export type ArrayVisualization = Definition<'array', ArrayFrame>
export type BarsVisualization = Definition<'bars', BarsFrame>
// slots is the most nodes the list ever holds, if that changes
export type ListVisualization = Definition<'list', ListFrame> & { slots?: number }
// depth is the most the stack ever holds
export type StackVisualization = Definition<'stack', StackFrame> & { depth: number }
// size is the drawing area the node positions are in
export type GraphVisualization = Definition<'graph', GraphFrame> & { size: [number, number] }
export type GridVisualization = Definition<'grid', GridFrame>
// width is how many bits to show
export type BitsVisualization = Definition<'bits', BitsFrame> & { width: number }

export type Visualization =
    | ArrayVisualization
    | BarsVisualization
    | ListVisualization
    | StackVisualization
    | GraphVisualization
    | GridVisualization
    | BitsVisualization
