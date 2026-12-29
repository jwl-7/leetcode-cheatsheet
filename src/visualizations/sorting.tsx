import { BarsFrame, BarsVisualization } from './types'

const VALUES = [5, 2, 8, 1, 6, 3]
const MORE_VALUES = [5, 2, 8, 1, 7, 3, 6, 4]
const STEP_MS = 1100

type Extras = Omit<BarsFrame, 'caption' | 'bars'>
type Push = (caption: string, extras?: Extras) => void

const span = (start: number, end: number) => Array.from({ length: Math.max(end - start, 0) }, (_, i) => start + i)

// the bars, and a way to save a step showing them as they are right now
const setUp = (values: number[]) => {
    const bars = values.map((value, id) => ({ id, value }))
    const frames: BarsFrame[] = []
    const push: Push = (caption, extras = {}) => { frames.push({ caption, bars: [...bars], ...extras }) }
    return { bars, frames, push, all: [...bars.keys()] }
}

type Bars = ReturnType<typeof setUp>['bars']

const swap = (bars: Bars, a: number, b: number) => { [bars[a], bars[b]] = [bars[b], bars[a]] }

// slides one bar down to an earlier spot, and the ones in between move up
const moveDown = (bars: Bars, from: number, to: number) => bars.splice(to, 0, ...bars.splice(from, 1))

const valuesOf = (bars: Bars, start = 0, end = bars.length) => bars.slice(start, end).map(bar => bar.value)

// merges two sorted halves that sit side by side. end is exclusive
const merge = (bars: Bars, push: Push, start: number, mid: number, end: number) => {
    let [left, right] = [start, mid]
    const range: [number, number] = [start, end - 1]

    push(`Merge ${valuesOf(bars, start, mid).join(', ')} with ${valuesOf(bars, mid, end).join(', ')}`, { range })
    while (left < right && right < end) {
        const [a, b] = [bars[left].value, bars[right].value]
        if (a > b) moveDown(bars, right++, left)
        push(a > b ? `${b} is smaller than ${a}, so ${b} goes next` : `${a} is no bigger than ${b}, so ${a} goes next`, { range, active: [left] })
        left++
    }
    push('One side is used up, so the rest just follows', { range, active: span(left, end) })
}

export const bubbleSort: BarsVisualization = {
    view: 'bars',
    goal: 'Swap neighbors until the biggest numbers bubble to the end',
    stepMs: STEP_MS,
    build: () => {
        const { bars, frames, push, all } = setUp(VALUES)
        let sorted: number[] = []

        push('Compare each pair of neighbors, left to right')
        for (let i = 0; i < bars.length; i++) {
            let swapped = false
            for (let j = 0; j < bars.length - i - 1; j++) {
                const [a, b] = [bars[j].value, bars[j + 1].value]
                const active = [j, j + 1]
                if (a > b) {
                    push(`${a} is bigger than ${b}, so swap them`, { active, sorted })
                    swap(bars, j, j + 1)
                    swapped = true
                    push(`Swapped ${a} and ${b}`, { active, sorted })
                } else {
                    push(`${a} and ${b} are already in order`, { active, sorted })
                }
            }
            if (!swapped) {
                push('A whole pass without a swap, so everything is sorted', { sorted: all })
                break
            }
            const last = bars.length - i - 1
            sorted = [...sorted, last]
            push(`${bars[last].value} is in its final place`, { sorted })
        }
        return frames
    }
}

export const selectionSort: BarsVisualization = {
    view: 'bars',
    goal: 'Find the smallest number left and put it next',
    stepMs: STEP_MS,
    build: () => {
        const { bars, frames, push, all } = setUp(VALUES)

        push('Everything still needs sorting')
        for (let i = 0; i < bars.length - 1; i++) {
            const sorted = span(0, i)
            let min = i
            for (let j = i + 1; j < bars.length; j++) {
                const [a, b] = [bars[j].value, bars[min].value]
                const active = [min, j]
                if (a < b) min = j
                push(a < b ? `${a} is smaller than ${b}, so it's the new smallest` : `${a} isn't smaller than ${b}`, { active, sorted })
            }
            const { value } = bars[min]
            const isMoving = min !== i
            if (isMoving) swap(bars, i, min)
            push(isMoving ? `Swap ${value} into place` : `${value} is already in place`, { active: [i], sorted: span(0, i + 1) })
        }
        push('Only the biggest is left, so everything is sorted', { sorted: all })
        return frames
    }
}

export const insertionSort: BarsVisualization = {
    view: 'bars',
    goal: 'Slide each number back to where it fits',
    stepMs: STEP_MS,
    build: () => {
        const { bars, frames, push, all } = setUp(VALUES)

        push(`Start with ${bars[0].value} as a sorted list of one`, { active: [0] })
        for (let start = 1; start < bars.length; start++) {
            const key = bars[start].value
            let i = start
            const range: [number, number] = [0, start]
            push(`Next up is ${key}`, { active: [i], range })
            while (i > 0 && key < bars[i - 1].value) {
                const bigger = bars[i - 1].value
                swap(bars, i, i - 1)
                i--
                push(`${bigger} is bigger, so it moves over`, { active: [i], range })
            }
            push(i ? `${bars[i - 1].value} isn't bigger, so ${key} stays here` : `${key} is the smallest so far, so it goes first`, { active: [i], range })
        }
        push('Every number has been placed, so the list is sorted', { sorted: all })
        return frames
    }
}

export const shellSort: BarsVisualization = {
    view: 'bars',
    goal: 'Insertion sort over big gaps first, then smaller ones',
    stepMs: STEP_MS,
    build: () => {
        const { bars, frames, push, all } = setUp([7, 6, 8, 4, 2, 3, 5, 1])

        for (const gap of [4, 1]) {
            const stats = [{ label: 'gap', value: gap }]
            push(gap === 4 ? 'Gaps longer than the list do nothing, so start at 4' : 'Now gap 1, a normal insertion sort with little left to do', { stats })
            for (let i = gap; i < bars.length; i++) {
                const { value } = bars[i]
                let j = i
                while (j >= gap && bars[j - gap].value > value) {
                    const bigger = bars[j - gap].value
                    swap(bars, j, j - gap)
                    j -= gap
                    push(`${bigger} is bigger than ${value}, so they trade places`, { active: [j, j + gap], stats })
                }
                if (j === i) push(`${bars[j - gap].value} and ${value} are already in order`, { active: [j - gap, j], stats })
            }
        }
        push('The last gap was 1, so everything is sorted', { sorted: all, stats: [{ label: 'gap', value: 1 }] })
        return frames
    }
}

export const mergeSort: BarsVisualization = {
    view: 'bars',
    goal: 'Split in half until single, then merge back in order',
    stepMs: STEP_MS,
    build: () => {
        const { bars, frames, push, all } = setUp(VALUES)

        const sort = (start: number, end: number) => {
            if (end - start <= 1) return
            const mid = start + Math.floor((end - start) / 2)
            push(`Split into ${valuesOf(bars, start, mid).join(', ')} and ${valuesOf(bars, mid, end).join(', ')}`, { range: [start, end - 1], active: span(start, mid) })
            sort(start, mid)
            sort(mid, end)
            merge(bars, push, start, mid, end)
        }

        sort(0, bars.length)
        push('The last two halves are merged, so everything is sorted', { sorted: all })
        return frames
    }
}

export const quickSort: BarsVisualization = {
    view: 'bars',
    goal: 'Pick a pivot, put smaller numbers before it and bigger ones after',
    build: () => {
        const { bars, frames, push, all } = setUp([5, 2, 8, 5, 1, 6, 3])
        const sorted: number[] = []

        const sort = (start: number, end: number) => {
            if (start >= end) return
            const range: [number, number] = [start, end - 1]
            if (end - start === 1) {
                sorted.push(start)
                push(`${bars[start].value} is on its own, so it's in place`, { range, sorted: [...sorted] })
                return
            }

            const pivotIndex = start + Math.floor((end - start) / 2)
            const pivot = bars[pivotIndex].value
            push(`Take the middle number, ${pivot}, as the pivot`, { range, active: [pivotIndex], sorted: [...sorted] })

            const part = bars.slice(start, end)
            const left = part.filter(bar => bar.value < pivot)
            const middle = part.filter(bar => bar.value === pivot)
            const right = part.filter(bar => bar.value > pivot)
            bars.splice(start, part.length, ...left, ...middle, ...right)
            const middleStart = start + left.length
            const rightStart = middleStart + middle.length
            sorted.push(...span(middleStart, rightStart))
            push(`Smaller goes left, bigger goes right${middle.length > 1 ? `, each ${pivot} between` : ''}`, { range, sorted: [...sorted] })

            sort(start, middleStart)
            sort(rightStart, end)
        }

        push('Start with the whole list')
        sort(0, bars.length)
        push('Every part is in place, so everything is sorted', { sorted: all })
        return frames
    }
}

export const timSort: BarsVisualization = {
    view: 'bars',
    goal: 'Sort short runs by insertion, then merge them (runs of 4 here, not 32)',
    stepMs: STEP_MS,
    build: () => {
        const { bars, frames, push, all } = setUp(MORE_VALUES)
        const run = 4

        push('Cut the list into runs of 4')
        for (let start = 0; start < bars.length; start += run) {
            const range: [number, number] = [start, start + run - 1]
            push(`Insertion sort the ${start ? 'second' : 'first'} run`, { range })
            for (let i = start + 1; i < start + run; i++) {
                const { value } = bars[i]
                let j = i
                while (j > start && value < bars[j - 1].value) j--
                if (j !== i) moveDown(bars, i, j)
                push(j === i ? `${value} is fine where it is` : `Slide ${value} back to where it fits`, { range, active: [j] })
            }
        }
        merge(bars, push, 0, run, bars.length)
        push('All runs are merged, so everything is sorted', { sorted: all })
        return frames
    }
}

export const heapSort: BarsVisualization = {
    view: 'bars',
    goal: 'Build a max heap, then keep moving the biggest to the end',
    stepMs: STEP_MS,
    build: () => {
        const { bars, frames, push, all } = setUp(VALUES)
        const size = bars.length

        const heapify = (n: number, i: number) => {
            const children = [2 * i + 1, 2 * i + 2].filter(child => child < n)
            if (!children.length) return
            const sorted = span(n, size)
            const { value } = bars[i]
            const largest = children.reduce((best, child) => bars[child].value > bars[best].value ? child : best, i)
            const names = children.map(child => bars[child].value).join(' and ')

            if (largest === i) {
                push(`${value} is bigger than ${names} below it, so it stays`, { active: [i, ...children], sorted })
                return
            }
            push(`${value} has ${names} below it, and ${bars[largest].value} is bigger`, { active: [i, ...children], sorted })
            swap(bars, i, largest)
            push(`Swap ${value} with ${bars[i].value}`, { active: [i, largest], sorted })
            heapify(n, largest)
        }

        push('Read the list as a tree: i has children at 2i + 1 and 2i + 2')
        for (let i = Math.floor(size / 2) - 1; i >= 0; i--) heapify(size, i)
        push(`It's a max heap now, so the biggest, ${bars[0].value}, is first`, { active: [0] })
        for (let i = size - 1; i > 0; i--) {
            const { value } = bars[0]
            swap(bars, i, 0)
            push(`Swap ${value} to the end, where it stays`, { active: [0], sorted: span(i, size) })
            heapify(i, 0)
        }
        push('The heap is empty, so everything is sorted', { sorted: all })
        return frames
    }
}

export const countingSort: BarsVisualization = {
    view: 'bars',
    goal: 'Count each number, then work out where it goes',
    build: () => {
        const { bars, frames, push: pushBars, all } = setUp([4, 2, 5, 2, 1, 4])
        const values = valuesOf(bars)
        const min = Math.min(...values)
        const count = Array(Math.max(...values) - min + 1).fill(0)
        const output: (string | number)[] = values.map(() => '·')

        const push: Push = (caption, extras) => pushBars(caption, {
            ...extras,
            strips: [{ label: 'count', values: [...count] }, { label: 'output', values: [...output] }]
        })

        push(`One counter for each number from ${min} to ${Math.max(...values)}`)
        values.forEach((value, index) => {
            count[value - min]++
            push(`Count ${value}, that's ${count[value - min]} so far`, { active: [index] })
        })
        for (let i = 1; i < count.length; i++) count[i] += count[i - 1]
        push('Add up the counts, so each one says where its number ends')
        for (let index = values.length - 1; index >= 0; index--) {
            const value = values[index]
            const position = count[value - min]
            output[position - 1] = value
            count[value - min]--
            push(`The count for ${value} is ${position}, so it goes in spot ${position}`, { active: [index] })
        }
        bars.sort((a, b) => a.value - b.value)
        push('The output is sorted', { sorted: all })
        return frames
    }
}

export const radixSort: BarsVisualization = {
    view: 'bars',
    goal: 'Sort by the ones digit, then by the tens digit',
    build: () => {
        const { bars, frames, push: pushBars, all } = setUp([52, 7, 31, 16, 25, 43])
        const max = Math.max(...valuesOf(bars))
        let count: number[] = Array(10).fill(0)
        let output: (string | number)[] = bars.map(() => '·')

        const push: Push = (caption, extras) => pushBars(caption, {
            ...extras,
            strips: [{ label: 'count', values: [...count] }, { label: 'output', values: [...output] }]
        })

        push('Start with one counter for each digit, 0 to 9')
        for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
            const name = exp === 1 ? 'ones' : 'tens'
            const digitOf = (value: number) => Math.floor(value / exp) % 10
            count = Array(10).fill(0)
            output = bars.map(() => '·')
            for (const bar of bars) count[digitOf(bar.value)]++
            push(`Count how often each ${name} digit shows up`)
            for (let i = 1; i < 10; i++) count[i] += count[i - 1]
            push('Add up the counts, so each one says where its digit ends')
            for (let i = bars.length - 1; i >= 0; i--) {
                const { value } = bars[i]
                const digit = digitOf(value)
                const position = count[digit]--
                output[position - 1] = value
                push(`${value} has ${name} digit ${digit}, so it goes in spot ${position}`, { active: [i] })
            }
            const order = [...output]
            bars.sort((a, b) => order.indexOf(a.value) - order.indexOf(b.value))
            push(`Copy the output back. It's sorted by the ${name} digit`)
        }
        push('No digits are left, so everything is sorted', { sorted: all })
        return frames
    }
}

export const cubeSort: BarsVisualization = {
    view: 'bars',
    goal: 'Split the work between 2 processors, then merge their parts',
    build: () => {
        const { bars, frames, push, all } = setUp(MORE_VALUES)
        const half = bars.length / 2
        const sortPart = (start: number, end: number) =>
            bars.splice(start, end - start, ...bars.slice(start, end).sort((a, b) => a.value - b.value))

        push('Start with 8 numbers and 2 processors')
        push('Processor 0 gets the first half', { range: [0, half - 1] })
        push('Processor 1 gets the second half', { range: [half, bars.length - 1] })
        sortPart(0, half)
        sortPart(half, bars.length)
        push('Both sort their own part at the same time', { active: all })
        push('Now they pair up and put their parts together')
        sortPart(0, bars.length)
        push('Processor 0 keeps the smaller half', { active: span(0, half) })
        push('Processor 1 keeps the bigger half', { active: span(half, bars.length) })
        push('Join the two parts and everything is sorted', { sorted: all })
        return frames
    }
}

export const bogoSort: BarsVisualization = {
    view: 'bars',
    goal: 'Shuffle until it happens to be sorted',
    build: () => {
        const { bars, frames, push, all } = setUp([3, 1, 4, 2])
        // the same shuffles every time, so this one is sure to end
        const shuffles = [[1, 4, 2, 3], [4, 3, 1, 2], [2, 1, 3, 4], [3, 4, 2, 1], [1, 2, 4, 3], [1, 2, 3, 4]]
        const attempts = (value: number) => ({ stats: [{ label: 'shuffles', value }] })

        push("It isn't sorted, so shuffle", attempts(0))
        shuffles.forEach((order, index) => {
            bars.sort((a, b) => order.indexOf(a.value) - order.indexOf(b.value))
            const isSorted = index === shuffles.length - 1
            const captions = ['Still not sorted, shuffle again', 'Nope, again', 'So close, but again', 'Worse. Again', 'Almost! Again']
            push(isSorted ? 'Sorted! It could just as well have taken forever' : captions[index], { ...attempts(index + 1), sorted: isSorted ? all : [] })
        })
        return frames
    }
}

export const pancakeSort: BarsVisualization = {
    view: 'bars',
    goal: 'Sort only by flipping the front of the list, like a pancake stack',
    build: () => {
        const { bars, frames, push, all } = setUp(VALUES)
        const flip = (end: number) => bars.splice(0, end + 1, ...bars.slice(0, end + 1).reverse())

        push('Each round moves the biggest number left to the end')
        for (let size = bars.length; size > 1; size--) {
            const sorted = span(size, bars.length)
            const values = valuesOf(bars, 0, size)
            const max = Math.max(...values)
            const index = values.indexOf(max)

            if (index === size - 1) {
                push(`${max} is the biggest left, and it's already in place`, { active: [index], sorted })
                continue
            }
            push(`${max} is the biggest left`, { active: [index], sorted })
            flip(index)
            push(index ? `Flip the first ${index + 1}, so ${max} is at the front` : `${max} is already at the front`, { active: [0], sorted })
            flip(size - 1)
            push(`Flip the first ${size}, so ${max} lands in place`, { active: [size - 1], sorted })
        }
        push('Everything is in place, so the list is sorted', { sorted: all })
        return frames
    }
}

export const sleepSort: BarsVisualization = {
    view: 'bars',
    goal: 'Every number sleeps for its own value, so small ones wake first',
    build: () => {
        const { bars, frames, push, all } = setUp(VALUES)
        const order = [...valuesOf(bars)].sort((a, b) => a - b)
        const awake: number[] = []
        const extras = (time: number) => ({
            stats: [{ label: 'time', value: `${time} ms` }],
            strips: [{ label: 'output', values: [...awake] }],
            sorted: bars.flatMap((bar, index) => awake.includes(bar.value) ? [index] : [])
        })

        push('Give every number a thread, and start them together', extras(0))
        for (const value of order) {
            awake.push(value)
            push(`${value} slept for ${value} ms. It wakes up and joins the output`, { ...extras(value), active: [bars.findIndex(bar => bar.value === value)] })
        }
        bars.sort((a, b) => a.value - b.value)
        push('Everyone is awake, and the output is sorted', { ...extras(order[order.length - 1]), sorted: all })
        return frames
    }
}
