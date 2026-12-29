import { GraphFrame, GraphVisualization } from './types'

// spots in the tree, in the order a heap array fills them
const SPOTS = [[180, 28], [105, 95], [255, 95], [60, 162]]

export const topKElements: GraphVisualization = {
    view: 'graph',
    goal: 'Keep the 3 biggest numbers with a min heap',
    size: [360, 190],
    build: () => {
        const values = [4, 9, 2, 7, 5, 8]
        const k = 3
        const heap: number[] = []
        const frames: GraphFrame[] = []

        const push = (caption: string, index: number, active?: number, isDone = false) => frames.push({
            caption,
            nodes: heap.map((value, i) => ({ id: String(i), label: value, x: SPOTS[i][0], y: SPOTS[i][1] })),
            edges: heap.slice(1).map((_, i) => ({ from: String(Math.floor(i / 2)), to: String(i + 1) })),
            active: active === undefined ? undefined : String(heap.indexOf(active)),
            visited: isDone ? heap.map((_, i) => String(i)) : [],
            stats: [{ label: 'heap size', value: heap.length }],
            strips: [{ label: 'to do', values: values.slice(index) }]
        })
        const swap = (a: number, b: number) => { [heap[a], heap[b]] = [heap[b], heap[a]] }

        const heappush = (num: number) => {
            heap.push(num)
            for (let i = heap.length - 1; i > 0;) {
                const parent = Math.floor((i - 1) / 2)
                if (heap[parent] <= heap[i]) break
                swap(i, parent)
                i = parent
            }
        }
        const heappop = () => {
            const [smallest] = heap
            const last = heap.pop()!
            if (heap.length) heap[0] = last
            for (let i = 0; ;) {
                const child = [2 * i + 1, 2 * i + 2].filter(c => c < heap.length).sort((a, b) => heap[a] - heap[b])[0]
                if (child === undefined || heap[i] <= heap[child]) break
                swap(i, child)
                i = child
            }
            return smallest
        }

        push('The heap starts empty', 0)
        values.forEach((num, index) => {
            heappush(num)
            push(`Push ${num}. The smallest number, ${heap[0]}, is always on top`, index + 1, num)
            if (heap.length > k) {
                push(`That's more than ${k}, so the smallest has to go`, index + 1, heap[0])
                push(`Pop ${heappop()}, and ${heap[0]} is the smallest now`, index + 1)
            }
        })
        push(`Done. ${[...heap].sort((a, b) => a - b).join(', ')} are the ${k} biggest`, values.length, undefined, true)
        return frames
    }
}
