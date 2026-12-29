import { GraphFrame, GraphVisualization } from './types'

const SIZE: [number, number] = [360, 190]
const NODES = [
    { id: 'a', label: 1, x: 180, y: 28 },
    { id: 'b', label: 2, x: 95, y: 95 },
    { id: 'c', label: 3, x: 265, y: 95 },
    { id: 'd', label: 4, x: 45, y: 162 },
    { id: 'e', label: 5, x: 145, y: 162 },
    { id: 'f', label: 6, x: 315, y: 162 }
]
const CHILDREN: Record<string, string[]> = { a: ['b', 'c'], b: ['d', 'e'], c: ['f'], d: [], e: [], f: [] }
const EDGES = Object.entries(CHILDREN).flatMap(([from, children]) => children.map(to => ({ from, to })))
const label = (id: string) => NODES.find(node => node.id === id)!.label

export const treeBfs: GraphVisualization = {
    view: 'graph',
    goal: 'Visit every node level by level, using a queue',
    size: SIZE,
    build: () => {
        const frames: GraphFrame[] = []
        const queue = ['a']
        const visited: string[] = []
        let level = 0

        const push = (caption: string, active?: string) => frames.push({
            caption,
            nodes: NODES,
            edges: EDGES,
            active,
            waiting: [...queue],
            visited: [...visited],
            stats: [{ label: 'level', value: level }],
            strips: [{ label: 'queue', values: queue.map(label) }, { label: 'visited', values: visited.map(label) }]
        })

        push('Start with the root in the queue')
        while (queue.length) {
            const length = queue.length
            push(`Level ${level} has ${length} ${length === 1 ? 'node' : 'nodes'} waiting`)
            for (let i = 0; i < length; i++) {
                const node = queue.shift()!
                push(`Take ${label(node)} from the front of the queue`, node)
                visited.push(node)
                queue.push(...CHILDREN[node])
                push(CHILDREN[node].length
                    ? `Add ${CHILDREN[node].map(label).join(' and ')} to the back of the queue`
                    : `${label(node)} has no children to add`, node)
            }
            if (queue.length) level++
        }
        push('The queue is empty, so every node has been visited')
        return frames
    }
}

export const treeDfsRecursive: GraphVisualization = {
    view: 'graph',
    goal: 'Visit every node, going all the way down before coming back',
    size: SIZE,
    build: () => {
        const frames: GraphFrame[] = []
        const calls: string[] = []
        const visited: string[] = []

        const push = (caption: string) => frames.push({
            caption,
            nodes: NODES,
            edges: EDGES,
            active: calls[calls.length - 1],
            waiting: [...calls],
            visited: [...visited],
            strips: [{ label: 'calls', values: calls.map(label) }, { label: 'visited', values: visited.map(label) }]
        })

        const dfs = (node: string) => {
            const children = CHILDREN[node]
            calls.push(node)
            visited.push(node)
            push(`Call dfs(${label(node)})${children.length ? '. Its left child is next' : ". It has no children, so it's done"}`)
            children.forEach((child, index) => {
                dfs(child)
                push(index < children.length - 1
                    ? `Back in dfs(${label(node)}). Its right child is next`
                    : `Back in dfs(${label(node)}), which is done too`)
            })
            calls.pop()
        }

        push('Start by calling dfs on the root')
        dfs('a')
        push('Every call has returned, so every node has been visited')
        return frames
    }
}

export const treeDfsIterative: GraphVisualization = {
    view: 'graph',
    goal: 'Visit every node depth first, using a stack',
    size: SIZE,
    build: () => {
        const frames: GraphFrame[] = []
        const stack = ['a']
        const visited: string[] = []

        const push = (caption: string, active?: string) => frames.push({
            caption,
            nodes: NODES,
            edges: EDGES,
            active,
            waiting: [...stack],
            visited: [...visited],
            strips: [{ label: 'stack', values: stack.map(label) }, { label: 'visited', values: visited.map(label) }]
        })

        push('Start with the root on the stack')
        while (stack.length) {
            const node = stack.pop()!
            visited.push(node)
            push(`Pop ${label(node)} off the top of the stack`, node)
            stack.push(...CHILDREN[node])
            push(CHILDREN[node].length
                ? `Push ${CHILDREN[node].map(label).join(', then ')}. The last one in comes out first`
                : `${label(node)} has no children to push`, node)
        }
        push('The stack is empty, so every node has been visited')
        return frames
    }
}
