import { ArrayFrame, ArrayVisualization, Stat } from './types'

const middle = (left: number, right: number) => Math.floor((left + right) / 2)

const recordTo = (frames: ArrayFrame[], values: ArrayFrame['values']) =>
    // last is the end of the part still being searched
    (caption: string, [left, mid, right]: [number, number, number], last: number, found?: number[], stats?: Stat[]) => frames.push({
        caption,
        values,
        found,
        stats,
        window: left <= last ? [left, last] : undefined,
        pointers: [{ label: 'left', index: left }, { label: 'mid', index: mid }, { label: 'right', index: right }]
    })

export const binarySearch: ArrayVisualization = {
    view: 'array',
    goal: 'Find 4 in a sorted array',
    build: () => {
        const values = [1, 3, 4, 6, 8, 11, 15, 18]
        const target = 4
        const frames: ArrayFrame[] = []
        const push = recordTo(frames, values)
        let left = 0
        let right = values.length - 1

        while (left <= right) {
            const mid = middle(left, right)
            push(`Look at the middle, ${values[mid]}`, [left, mid, right], right)
            if (values[mid] === target) {
                push(`That's ${target}, found at index ${mid}`, [left, mid, right], right, [mid])
                break
            }
            if (values[mid] > target) {
                right = mid - 1
                push(`${values[mid]} is too big, so drop it and everything after it`, [left, mid, right], right)
            } else {
                left = mid + 1
                push(`${values[mid]} is too small, so drop it and everything before it`, [left, mid, right], right)
            }
        }
        return frames
    }
}

// the same search twice, one goes left when it hits the target and the other goes right
const insertionPoint = (isLeft: boolean): ArrayVisualization => {
    const target = 4

    return {
        view: 'array',
        goal: isLeft ? `Find the first spot where ${target} could go` : `Find the last spot where ${target} could go`,
        build: () => {
            const values = [1, 2, 4, 4, 4, 7, 9]
            const frames: ArrayFrame[] = []
            // right starts one past the end, since the answer can be there too
            const push = recordTo(frames, [...values, null])
            let left = 0
            let right = values.length
            let mid = middle(left, right)

            push('right starts one past the end, since that spot counts too', [left, mid, right], right - 1)
            while (left < right) {
                mid = middle(left, right)
                const value = values[mid]
                const isDropped = isLeft ? value < target : value <= target
                push(`Look at the middle, ${value}`, [left, mid, right], right - 1)
                if (isDropped) left = mid + 1
                else right = mid
                push(isDropped
                    ? `${value} is ${isLeft ? `less than ${target}` : `${target} or less`}, so move left past it`
                    : `${value} is ${isLeft ? `${target} or more` : `more than ${target}`}, so move right here`, [left, mid, right], right - 1)
            }
            push(isLeft
                ? `left and right meet at index ${left}, before the first ${target}`
                : `left and right meet at index ${left}, just after the last ${target}`, [left, mid, right], right - 1, [left])
            return frames
        }
    }
}

export const leftInsertion = insertionPoint(true)
export const rightInsertion = insertionPoint(false)

export const greedyMinimum: ArrayVisualization = {
    view: 'array',
    goal: 'Piles of 3, 6, 7 and 8 bananas: the slowest speed that eats them in 8 hours',
    build: () => {
        const piles = [3, 6, 7, 8]
        const limit = 8
        const speeds = Array.from({ length: Math.max(...piles) }, (_, i) => i + 1)
        const frames: ArrayFrame[] = []
        const push = recordTo(frames, speeds)
        let left = 1
        let right = speeds.length
        let mid = middle(left, right)
        const at = (): [number, number, number] => [left - 1, mid - 1, right - 1]
        const hours = (speed: number) => piles.reduce((total, pile) => total + Math.ceil(pile / speed), 0)
        const stats = (value: number | string) => [{ label: 'hours', value }]

        push(`These are the possible speeds, 1 to ${right} an hour`, at(), right - 1, [], stats('-'))
        while (left <= right) {
            mid = middle(left, right)
            const time = hours(mid)
            const isEnough = time <= limit
            push(`Try speed ${mid}. It takes ${time} hours, ${isEnough ? 'fast enough' : 'too slow'}`, at(), right - 1, [], stats(time))
            if (isEnough) right = mid - 1
            else left = mid + 1
            push(isEnough ? 'Maybe slower works too, so look left' : 'It has to be faster, so look right', at(), right - 1, [], stats(time))
        }
        push(`left stops at ${left}, the slowest speed that works`, at(), right - 1, [left - 1], stats(hours(left)))
        return frames
    }
}

export const greedyMaximum: ArrayVisualization = {
    view: 'array',
    goal: 'Cut ropes of 9, 7 and 5 into 4 equal pieces, as long as possible',
    build: () => {
        const ropes = [9, 7, 5]
        const needed = 4
        const lengths = Array.from({ length: Math.max(...ropes) }, (_, i) => i + 1)
        const frames: ArrayFrame[] = []
        const push = recordTo(frames, lengths)
        let left = 1
        let right = lengths.length
        let mid = middle(left, right)
        const at = (): [number, number, number] => [left - 1, mid - 1, right - 1]
        const pieces = (length: number) => ropes.reduce((total, rope) => total + Math.floor(rope / length), 0)
        const stats = (value: number | string) => [{ label: 'pieces', value }]

        push(`These are the possible lengths, 1 to ${right}`, at(), right - 1, [], stats('-'))
        while (left <= right) {
            mid = middle(left, right)
            const count = pieces(mid)
            const isEnough = count >= needed
            push(`Try length ${mid}. That gives ${count} pieces, ${isEnough ? 'enough' : 'too few'}`, at(), right - 1, [], stats(count))
            if (isEnough) left = mid + 1
            else right = mid - 1
            push(isEnough ? 'Maybe longer works too, so look right' : 'They have to be shorter, so look left', at(), right - 1, [], stats(count))
        }
        push(`right stops at ${right}, the longest length that works`, at(), right - 1, [right - 1], stats(pieces(right)))
        return frames
    }
}
