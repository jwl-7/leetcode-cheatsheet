import { ArrayFrame, ArrayVisualization } from './types'

export const numberOfSubarrays: ArrayVisualization = {
    view: 'array',
    goal: 'Count the subarrays that add up to 3',
    build: () => {
        const values = [2, 1, -1, 1, 2]
        const k = 3
        const counts = new Map([[0, 1]])
        const frames: ArrayFrame[] = []
        let ans = 0
        let curr = 0

        const push = (caption: string, index?: number) => frames.push({
            caption,
            values,
            pointers: index === undefined ? [] : [{ label: 'num', index }],
            stats: [{ label: 'curr', value: curr }, { label: 'ans', value: ans }],
            strips: [{ label: 'counts', values: [...counts].map(([sum, count]) => `${sum}: ${count}`) }]
        })

        push('counts tracks every running sum so far, starting at 0')
        values.forEach((num, index) => {
            curr += num
            push(`Add ${num}, so the running sum is ${curr}`, index)
            const matches = counts.get(curr - k) ?? 0
            ans += matches
            push(matches
                ? `We had ${curr} - ${k} = ${curr - k} before, ${matches === 1 ? 'once' : `${matches} times`}, so add ${matches}`
                : `We never had ${curr} - ${k} = ${curr - k}, so nothing ends here`, index)
            counts.set(curr, (counts.get(curr) ?? 0) + 1)
            push(`Remember the sum ${curr}`, index)
        })
        push(`Done. ${ans} subarrays add up to ${k}`)
        return frames
    }
}

export const hashMapSlidingWindow: ArrayVisualization = {
    view: 'array',
    goal: 'Find the longest stretch without a repeated letter',
    build: () => {
        const values = ['a', 'b', 'c', 'b', 'd', 'a', 'd']
        const letters = new Set<string>()
        const frames: ArrayFrame[] = []
        let left = 0
        let best: [number, number] = [0, -1]

        const push = (caption: string, right: number, found?: number[]) => frames.push({
            caption,
            values,
            found,
            window: [left, right],
            pointers: [{ label: 'left', index: left }, { label: 'right', index: right }],
            stats: [{ label: 'longest', value: best[1] - best[0] + 1 }],
            strips: [{ label: 'window', values: [...letters] }]
        })

        values.forEach((letter, right) => {
            while (letters.has(letter)) {
                push(`${letter} is already in the window`, right)
                const removed = values[left]
                letters.delete(removed)
                left++
                push(`Drop ${removed} from the left`, right)
            }
            letters.add(letter)
            const isLonger = right - left > best[1] - best[0]
            if (isLonger) best = [left, right]
            push(isLonger ? `Add ${letter}. That's the longest so far` : `Add ${letter}. Not longer than before`, right)
        })
        left = best[0]
        letters.clear()
        const answer = values.slice(best[0], best[1] + 1)
        answer.forEach(letter => letters.add(letter))
        push(`Done. The longest is ${answer.join('')}`, best[1], answer.map((_, index) => best[0] + index))
        return frames
    }
}
