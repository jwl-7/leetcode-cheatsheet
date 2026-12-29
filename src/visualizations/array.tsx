import { ArrayFrame, ArrayVisualization, GridFrame, GridVisualization } from './types'

const range = (start: number, end: number) => Array.from({ length: end - start + 1 }, (_, i) => start + i)

export const twoPointersOneInput: ArrayVisualization = {
    view: 'array',
    goal: 'Find two numbers that add up to 10 in a sorted array',
    build: () => {
        const values = [1, 3, 4, 6, 8, 11, 15]
        const target = 10
        const frames: ArrayFrame[] = []
        let left = 0
        let right = values.length - 1

        const push = (caption: string, found?: number[]) => frames.push({
            caption,
            values,
            found,
            pointers: [{ label: 'left', index: left }, { label: 'right', index: right }],
            stats: [{ label: 'sum', value: values[left] + values[right] }, { label: 'target', value: target }]
        })

        push('Start with one pointer at each end')
        while (left < right) {
            const sum = values[left] + values[right]
            const math = `${values[left]} + ${values[right]} = ${sum}`

            if (sum === target) {
                push(`${math}, that's the pair`, [left, right])
                break
            }
            if (sum < target) {
                push(`${math} is too small, so move left up to a bigger number`)
                left++
            } else {
                push(`${math} is too big, so move right down to a smaller number`)
                right--
            }
        }
        return frames
    }
}

export const slidingWindow: ArrayVisualization = {
    view: 'array',
    goal: 'Find the longest subarray with a sum of 8 or less',
    build: () => {
        const values = [3, 1, 2, 7, 4, 2, 1, 1, 5]
        const limit = 8
        const frames: ArrayFrame[] = []
        let left = 0
        let right = 0
        let sum = 0
        let best: number[] = []

        const push = (caption: string, found?: number[]) => frames.push({
            caption,
            values,
            found,
            window: [left, right],
            pointers: [{ label: 'left', index: left }, { label: 'right', index: right }],
            stats: [{ label: 'sum', value: sum }, { label: 'limit', value: limit }, { label: 'longest', value: best.length }]
        })

        for (; right < values.length; right++) {
            sum += values[right]
            push(sum > limit
                ? `Add ${values[right]}. The sum is ${sum}, over the limit`
                : `Add ${values[right]}. The sum is ${sum}, still within the limit`)

            while (sum > limit) {
                const removed = values[left]
                sum -= removed
                left++
                push(`Drop ${removed} from the left. The sum is ${sum}${sum > limit ? ', still over' : ', back within the limit'}`)
            }

            if (right - left + 1 > best.length) {
                best = range(left, right)
                push(`New longest: ${best.length} ${best.length === 1 ? 'number' : 'numbers'}`, best)
            }
        }

        left = best[0]
        right = best[best.length - 1]
        sum = best.reduce((total, index) => total + values[index], 0)
        push(`Done. The longest is [${best.map(index => values[index]).join(', ')}]`, best)
        return frames
    }
}

export const prefixSum: ArrayVisualization = {
    view: 'array',
    goal: 'Keep a running total, so any range sum is one subtraction',
    build: () => {
        const values = [3, 1, 4, 2, 5]
        const prefix = [values[0]]
        const frames: ArrayFrame[] = []

        const push = (caption: string, index?: number, bounds?: [number, number]) => frames.push({
            caption,
            values,
            window: bounds,
            pointers: index === undefined ? [] : [{ label: 'i', index }],
            strips: [{ label: 'prefix', values: [...prefix] }]
        })

        push(`The first total is just ${values[0]}`, 0)
        for (let i = 1; i < values.length; i++) {
            const last = prefix[i - 1]
            prefix.push(last + values[i])
            push(`${last} + ${values[i]} = ${prefix[i]}`, i)
        }
        push(`Now to sum ${values.slice(2).join(' + ')}, take the total up to its end: ${prefix[4]}`, undefined, [2, 4])
        push(`Then take away the total before it: ${prefix[4]} - ${prefix[1]} = ${prefix[4] - prefix[1]}`, undefined, [2, 4])
        return frames
    }
}

export const stringBuilding: ArrayVisualization = {
    view: 'array',
    goal: 'Collect the pieces in a list, then join them once',
    build: () => {
        const values = ['h', 'e', 'l', 'l', 'o']
        const pieces: string[] = []
        const frames: ArrayFrame[] = []

        const push = (caption: string, index?: number, result: string[] = []) => frames.push({
            caption,
            values,
            pointers: index === undefined ? [] : [{ label: 'char', index }],
            strips: [{ label: 'ans', values: [...pieces] }, { label: 'result', values: result }]
        })

        push('Adding to a string can copy all of it each time, so use a list')
        values.forEach((char, index) => {
            pieces.push(char)
            push(`Append ${char} to the list`, index)
        })
        push('Join everything into one string at the end', undefined, [pieces.join('')])
        return frames
    }
}

export const twoPointersTwoInputs: GridVisualization = {
    view: 'grid',
    goal: 'Merge two sorted arrays into one',
    build: () => {
        const arrays = [[1, 4, 6, 9], [2, 3, 7]]
        const frames: GridFrame[] = []
        const names = ['arr1', 'arr2', 'ans'].map((value, row) => ({ id: value, value, row, column: 0, plain: true }))
        const idOf = (array: number, index: number) => `${array}-${index}`
        let cells = arrays.flatMap((array, row) => array.map((value, index) => ({ id: idOf(row, index), value, row, column: index + 1 })))
        const next = [0, 0]
        const taken: string[] = []

        const push = (caption: string) => frames.push({
            caption,
            rows: 3,
            columns: 8,
            cells: [...names, ...cells],
            active: next.flatMap((index, array) => index < arrays[array].length ? [idOf(array, index)] : []),
            found: [...taken],
            stats: [{ label: 'i', value: next[0] }, { label: 'j', value: next[1] }]
        })
        const take = (array: number) => {
            const id = idOf(array, next[array]++)
            taken.push(id)
            cells = cells.map(cell => cell.id === id ? { ...cell, row: 2, column: taken.length } : cell)
        }

        push('i and j start at the front of each array')
        while (next[0] < arrays[0].length && next[1] < arrays[1].length) {
            const [a, b] = [arrays[0][next[0]], arrays[1][next[1]]]
            take(a <= b ? 0 : 1)
            push(a <= b ? `${a} is smaller than ${b}, so take it and move i` : `${b} is smaller than ${a}, so take it and move j`)
        }
        arrays.forEach((array, index) => {
            while (next[index] < array.length) {
                const value = array[next[index]]
                take(index)
                push(`arr${2 - index} is used up, so take ${value} from arr${index + 1}`)
            }
        })
        push('Both arrays are used up, so the merge is done')
        return frames
    }
}
