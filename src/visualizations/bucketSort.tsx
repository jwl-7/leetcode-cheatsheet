import { GridFrame, GridVisualization } from './types'

const BUCKETS = 10
const FLOOR = 4

export const bucketSort: GridVisualization = {
    view: 'grid',
    goal: 'Drop numbers into 10 buckets, sort each one, then read them out',
    build: () => {
        const values = [29, 5, 43, 8, 33, 3, 25, 53]
        const frames: GridFrame[] = []
        const min = Math.min(...values)
        const size = (Math.max(...values) - min) / BUCKETS
        const buckets: number[][] = Array.from({ length: BUCKETS }, () => [])
        const placed = new Map(values.map((value, column) => [value, { row: 0, column }]))
        const floor = buckets.map((_, column) => ({ id: `bucket-${column}`, value: column, row: FLOOR, column, plain: true }))

        const push = (caption: string, active: number[] = [], found: number[] = []) => frames.push({
            caption,
            rows: FLOOR + 1,
            columns: BUCKETS,
            cells: [...floor, ...values.map(value => ({ id: String(value), value, ...placed.get(value)! }))],
            active: active.map(String),
            found: found.map(String),
            stats: [{ label: 'bucket size', value: size }]
        })

        const settle = (index: number) =>
            buckets[index].forEach((value, height) => placed.set(value, { row: FLOOR - 1 - height, column: index }))

        push(`The numbers span ${min} to ${Math.max(...values)}, so each bucket covers ${size}`)
        for (const value of values) {
            const index = Math.min(Math.floor((value - min) / size), BUCKETS - 1)
            buckets[index].push(value)
            settle(index)
            push(index === BUCKETS - 1 ? `${value} is the biggest, so it goes in the last bucket` : `(${value} - ${min}) / ${size} rounds down to ${index}, so bucket ${index}`, [value])
        }
        buckets.forEach((bucket, index) => {
            if (bucket.length < 2) return
            bucket.sort((a, b) => a - b)
            settle(index)
            push(`Sort bucket ${index}, with the smallest at the bottom`, bucket)
        })
        const output: number[] = []
        buckets.forEach((bucket, index) => {
            if (!bucket.length) return
            for (const value of bucket) {
                placed.set(value, { row: 0, column: output.length })
                output.push(value)
            }
            push(`Take ${bucket.join(' and ')} out of bucket ${index}`, bucket, output)
        })
        push('The buckets are empty, and everything is sorted', [], output)
        return frames
    }
}
