import { StackFrame, StackVisualization } from './types'

// the two only differ in which numbers get popped
const monotonic = (values: number[], isSmaller: boolean): StackVisualization => {
    const word = isSmaller ? 'smaller' : 'bigger'

    return {
        view: 'stack',
        goal: `For each number, find the next ${word} one to its right`,
        depth: 3,
        build: () => {
            const answers: string[] = values.map(() => '·')
            const stack: number[] = []
            const frames: StackFrame[] = []

            const push = (caption: string, index?: number, found?: number[]) => frames.push({
                caption,
                array: { caption, values, found, pointers: index === undefined ? [] : [{ label: 'num', index }] },
                stack: stack.map(id => ({ id, value: values[id] })),
                strips: [{ label: 'answer', values: [...answers] }]
            })
            const beats = (num: number, top: number) => isSmaller ? num < top : num > top

            push(`The stack holds numbers still waiting for a ${word} one`)
            values.forEach((num, index) => {
                while (stack.length && beats(num, values[stack[stack.length - 1]])) {
                    const top = stack[stack.length - 1]
                    push(`${num} is ${word} than ${values[top]} on top, so ${values[top]} has its answer`, index, [top])
                    stack.pop()
                    answers[top] = String(num)
                    push(`Pop ${values[top]}. Its next ${word} number is ${num}`, index)
                }
                stack.push(index)
                push(`Push ${num}. The stack still ${isSmaller ? 'increases' : 'decreases'} from bottom to top`, index)
            })
            stack.forEach(index => { answers[index] = '-' })
            push(`Done. Nothing ${word} comes after ${stack.map(index => values[index]).join(', ')}`)
            return frames
        }
    }
}

export const monotonicIncreasing = monotonic([4, 6, 3, 5, 7, 2], true)
export const monotonicDecreasing = monotonic([4, 2, 5, 3, 1, 6], false)
