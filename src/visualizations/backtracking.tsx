import { GraphFrame, GraphNode, GraphVisualization } from './types'

const LETTERS = ['a', 'b', 'c']
const LENGTH = 2

export const backtracking: GraphVisualization = {
    view: 'graph',
    goal: `List every way to pick ${LENGTH} of a, b and c, in order`,
    size: [380, 185],
    build: () => {
        const frames: GraphFrame[] = []
        const nodes: GraphNode[] = []
        const answers: string[] = []
        const curr: string[] = []

        const push = (caption: string, active: string) => frames.push({
            caption,
            nodes: [...nodes],
            edges: nodes.filter(({ id }) => id !== 'root').map(({ id }) => ({ from: id.length > 1 ? id[0] : 'root', to: id })),
            active,
            visited: [...answers],
            strips: [{ label: 'curr', values: [...curr] }, { label: 'answer', values: [...answers] }]
        })

        const backtrack = (x: number) => {
            const id = curr.join('') || 'root'
            nodes.push({ id, label: curr.join('') || '-', x, y: 25 + curr.length * 65 })

            if (curr.length === LENGTH) {
                answers.push(id)
                push(`${id} has ${LENGTH} letters, so save it and go back`, id)
                return
            }
            push(curr.length ? `Pick ${id}, then look for a second letter` : 'Start with nothing picked', id)

            const options = LETTERS.filter(letter => !curr.includes(letter))
            options.forEach((letter, index) => {
                curr.push(letter)
                const spread = curr.length === 1 ? 125 : 64
                backtrack(x + (index - (options.length - 1) / 2) * spread)
                curr.pop()
                const isLast = index === options.length - 1
                push(isLast ? `Take ${letter} back out. Nothing else to try here` : `Take ${letter} back out and try ${options[index + 1]}`, id)
            })
        }

        backtrack(190)
        push(`Every branch has been tried, giving ${answers.length} answers`, 'root')
        return frames
    }
}
