import { ArrayFrame, ArrayVisualization, GraphFrame, GraphNode, GraphVisualization } from './types'

const STAIRS = 5

// where each call is drawn. the path is the steps taken to get there, so 5 -> 4 -> 2 is '12'
const CALLS: Record<string, [n: number, x: number, y: number]> = {
    '': [5, 250, 25],
    '1': [4, 185, 80],
    '11': [3, 120, 135],
    '111': [2, 70, 190],
    '1111': [1, 30, 245],
    '1112': [0, 110, 245],
    '112': [1, 170, 190],
    '12': [2, 250, 135],
    '2': [3, 315, 80]
}

export const topDown: GraphVisualization = {
    view: 'graph',
    goal: `Count the ways to climb ${STAIRS} stairs, 1 or 2 at a time`,
    size: [350, 270],
    build: () => {
        const frames: GraphFrame[] = []
        const cache = new Map<number, number>()
        const nodes: GraphNode[] = []
        const calls: string[] = []
        const done: string[] = []

        const push = (caption: string, active?: string) => frames.push({
            caption,
            nodes: [...nodes],
            edges: nodes.filter(({ id }) => id !== 'call').map(({ id }) => ({ from: id.slice(0, -1), to: id })),
            active,
            waiting: [...calls],
            visited: [...done],
            strips: [{ label: 'cache', values: [...cache].map(([n, ways]) => `${n}: ${ways}`) }]
        })

        const dp = (path: string): number => {
            const [n, x, y] = CALLS[path]
            const id = `call${path}`
            nodes.push({ id, label: n, x, y })

            if (cache.has(n)) {
                done.push(id)
                push(`dp(${n}) is already in the cache, so it's ${cache.get(n)}`, id)
                return cache.get(n)!
            }
            if (n <= 1) {
                cache.set(n, 1)
                done.push(id)
                push(`dp(${n}) is a base case, there's 1 way`, id)
                return 1
            }
            calls.push(id)
            push(`dp(${n}) needs dp(${n - 1}) and dp(${n - 2})`, id)
            const [one, two] = [dp(`${path}1`), dp(`${path}2`)]
            cache.set(n, one + two)
            calls.pop()
            done.push(id)
            push(`dp(${n}) = ${one} + ${two} = ${one + two}. Save it in the cache`, id)
            return one + two
        }

        const ways = dp('')
        push(`There are ${ways} ways, and no answer was worked out twice`)
        return frames
    }
}

export const bottomUp: ArrayVisualization = {
    view: 'array',
    goal: `Count the ways to climb ${STAIRS} stairs, 1 or 2 at a time`,
    build: () => {
        const dp: (number | null)[] = Array(STAIRS + 1).fill(null)
        const frames: ArrayFrame[] = []

        const push = (caption: string, index?: number, bounds?: [number, number], found?: number[]) => frames.push({
            caption,
            values: [...dp],
            found,
            window: bounds,
            pointers: index === undefined ? [] : [{ label: `${index} ${index === 1 ? 'stair' : 'stairs'}`, index }]
        })

        push('One slot for each number of stairs, 0 up to 5')
        for (let i = 0; i <= STAIRS; i++) {
            if (i <= 1) {
                dp[i] = 1
                push(`${i} ${i === 1 ? 'stair is' : 'stairs is'} a base case, there's 1 way`, i)
                continue
            }
            const [two, one] = [dp[i - 2]!, dp[i - 1]!]
            dp[i] = two + one
            push(`The last step comes from 1 or 2 stairs down: ${one} + ${two} = ${dp[i]}`, i, [i - 2, i - 1])
        }
        push(`The last slot has the answer: ${dp[STAIRS]} ways`, STAIRS, undefined, [STAIRS])
        return frames
    }
}

export const kadane: ArrayVisualization = {
    view: 'array',
    goal: 'Find the subarray with the biggest sum',
    build: () => {
        const values = [2, -5, 4, -1, 3, -4, 1]
        const frames: ArrayFrame[] = []
        let start = 0
        let current = values[0]
        let max = values[0]
        let best: [number, number] = [0, 0]

        const push = (caption: string, end: number, found?: number[]) => frames.push({
            caption,
            values,
            found,
            window: [start, end],
            pointers: [{ label: 'num', index: end }],
            stats: [{ label: 'curr_sub', value: current }, { label: 'max_sub', value: max }]
        })

        push(`Start with just ${values[0]}`, 0)
        for (let i = 1; i < values.length; i++) {
            const num = values[i]
            const extended = current + num
            const isFresh = num > extended
            const before = current
            if (isFresh) start = i
            current = Math.max(extended, num)
            const isBest = current > max
            if (isBest) {
                max = current
                best = [start, i]
            }
            const choice = isFresh
                ? `${num} alone beats ${before} + ${num}, so start over`
                : `Keep going: ${before} ${num < 0 ? '-' : '+'} ${Math.abs(num)} = ${current}`
            push(`${choice}${isBest ? `. ${isFresh ? "It's" : "That's"} the best so far` : ''}`.replace(/\+ -/g, '- '), i)
        }
        start = best[0]
        current = max
        const answer = values.slice(best[0], best[1] + 1)
        push(`Done. [${answer.join(', ')}] adds up to ${max}`, best[1], answer.map((_, index) => best[0] + index))
        return frames
    }
}
