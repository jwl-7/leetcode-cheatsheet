import { ListFrame, ListVisualization } from './types'

export const reverseLinkedList: ListVisualization = {
    view: 'list',
    goal: 'Reverse the list by flipping one arrow at a time',
    build: () => {
        const values = [1, 2, 3, 4]
        const next = values.map((_, index) => index + 1)
        const frames: ListFrame[] = []
        let prev = -1
        let curr = 0

        const push = (caption: string, nxt?: number, found?: number[]) => frames.push({
            caption,
            values,
            next: [...next],
            found,
            pointers: [
                { label: 'prev', index: prev },
                { label: 'curr', index: curr },
                ...(nxt === undefined ? [] : [{ label: 'nxt', index: nxt }])
            ]
        })

        push('prev starts at null, curr at the head')
        while (curr < values.length) {
            const nxt = next[curr]
            push(nxt < values.length ? `Save ${values[nxt]} as nxt so the rest isn't lost` : 'nxt is null, this is the last node', nxt)
            next[curr] = prev
            push(`Point ${values[curr]} back at ${prev < 0 ? 'null' : values[prev]}`, nxt)
            prev = curr
            curr = nxt
            push('Move prev and curr one step along')
        }
        push(`curr is null, so prev is the new head: ${values[prev]}`, undefined, [...values.keys()])
        return frames
    }
}

export const fastAndSlowPointer: ListVisualization = {
    view: 'list',
    goal: 'Find the middle of the list in one pass',
    build: () => {
        const values = [1, 2, 3, 4, 5]
        const next = values.map((_, index) => index + 1)
        const frames: ListFrame[] = []
        let slow = 0
        let fast = 0

        const push = (caption: string, found?: number[]) => frames.push({
            caption,
            values,
            next,
            found,
            pointers: [{ label: 'slow', index: slow }, { label: 'fast', index: fast }]
        })

        push('Both pointers start at the head')
        while (fast < values.length && next[fast] < values.length) {
            slow = next[slow]
            push('slow moves one node')
            fast = next[next[fast]]
            push('fast moves two nodes')
        }
        push(`fast has no next node, so slow is in the middle: ${values[slow]}`, [slow])
        return frames
    }
}
