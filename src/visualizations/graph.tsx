import { GraphEdge, GraphFrame, GraphNode, GraphVisualization } from './types'

const place = (spots: Record<string, [number, number]>): GraphNode[] =>
    Object.entries(spots).map(([id, [x, y]]) => ({ id, label: id, x, y }))

const idOf = ({ from, to }: GraphEdge) => `${from}-${to}`
// for undirected graphs, whose edges are all written in alphabetical order
const edgeBetween = (a: string, b: string) => [a, b].sort().join('-')

const SIZE: [number, number] = [370, 190]
const NODES = place({ A: [50, 95], B: [140, 35], C: [140, 155], D: [230, 35], E: [230, 155], F: [320, 95] })
const GRAPH: Record<string, string[]> = {
    A: ['B', 'C'], B: ['A', 'D'], C: ['A', 'D', 'E'], D: ['B', 'C', 'F'], E: ['C', 'F'], F: ['D', 'E']
}
const EDGES = Object.entries(GRAPH).flatMap(([from, others]) => others.filter(to => to > from).map(to => ({ from, to })))

export const graphDfsRecursive: GraphVisualization = {
    view: 'graph',
    goal: 'Visit every node from A, following each path as far as it goes',
    size: SIZE,
    build: () => {
        const frames: GraphFrame[] = []
        const seen = ['A']
        const calls: string[] = []
        const walked: string[] = []

        const push = (caption: string) => frames.push({
            caption,
            nodes: NODES,
            edges: EDGES,
            active: calls[calls.length - 1],
            visited: [...seen],
            walked: [...walked],
            strips: [{ label: 'calls', values: [...calls] }, { label: 'seen', values: [...seen] }]
        })

        const dfs = (node: string) => {
            calls.push(node)
            push(`Call dfs(${node})`)
            for (const neighbor of GRAPH[node]) {
                if (seen.includes(neighbor)) continue
                seen.push(neighbor)
                walked.push(edgeBetween(node, neighbor))
                push(`${neighbor} is next to ${node} and hasn't been seen, so go there`)
                dfs(neighbor)
            }
            push(`Every neighbor of ${node} has been seen, so dfs(${node}) returns`)
            calls.pop()
        }

        push('Mark A as seen')
        dfs('A')
        push('Every call has returned, so every node has been visited')
        return frames
    }
}

// a queue gives BFS and a stack gives DFS, the rest is the same
const traverse = (isQueue: boolean): GraphVisualization => ({
    view: 'graph',
    goal: isQueue ? 'Visit every node from A, closest ones first' : 'Visit every node from A depth first, using a stack',
    size: SIZE,
    build: () => {
        const frames: GraphFrame[] = []
        const waiting = ['A']
        const seen = new Set(waiting)
        const visited: string[] = []
        const walked: string[] = []
        const name = isQueue ? 'queue' : 'stack'

        const push = (caption: string, active?: string) => frames.push({
            caption,
            nodes: NODES,
            edges: EDGES,
            active,
            waiting: [...waiting],
            visited: [...visited],
            walked: [...walked],
            strips: [{ label: name, values: [...waiting] }, { label: 'visited', values: [...visited] }]
        })

        push(`Start with A in the ${name}`)
        while (waiting.length) {
            const node = isQueue ? waiting.shift()! : waiting.pop()!
            visited.push(node)
            push(isQueue ? `Take ${node} from the front of the queue` : `Pop ${node} off the top of the stack`, node)
            const fresh = GRAPH[node].filter(neighbor => !seen.has(neighbor))
            for (const neighbor of fresh) {
                seen.add(neighbor)
                waiting.push(neighbor)
                walked.push(edgeBetween(node, neighbor))
            }
            push(fresh.length
                ? `${isQueue ? 'Add' : 'Push'} ${fresh.join(' and ')}, and mark ${fresh.length > 1 ? 'them' : 'it'} as seen`
                : `Every neighbor of ${node} has been seen already`, node)
        }
        push(`The ${name} is empty, so every node has been visited`)
        return frames
    }
})

export const graphBfs = traverse(true)
export const graphDfsIterative = traverse(false)

const show = (distance: number) => distance === Infinity ? '∞' : distance

export const dijkstra: GraphVisualization = {
    view: 'graph',
    goal: 'Find the shortest distance from A to every node',
    size: [385, 200],
    build: () => {
        const nodes = place({ A: [45, 100], B: [150, 45], C: [150, 155], D: [255, 100], E: [345, 100] })
        const edges = ([['A', 'B', 4], ['A', 'C', 1], ['B', 'D', 1], ['C', 'B', 2], ['C', 'D', 5], ['D', 'E', 3]] as const)
            .map(([from, to, label]) => ({ from, to, label, directed: true }))
        const distances: Record<string, number> = Object.fromEntries(nodes.map(({ id }) => [id, Infinity]))
        const heap: [number, string][] = [[0, 'A']]
        const done: string[] = []
        const frames: GraphFrame[] = []
        distances.A = 0

        const push = (caption: string, active?: string, activeEdge?: string) => frames.push({
            caption,
            nodes: nodes.map(node => ({ ...node, note: show(distances[node.id]) })),
            edges,
            active,
            activeEdge,
            visited: [...done],
            walked: [],
            strips: [{ label: 'heap', values: heap.map(([distance, node]) => `${node}: ${distance}`) }]
        })

        push('A is 0 away from itself, and the rest is unknown')
        while (heap.length) {
            const [distance, node] = heap.shift()!
            if (distance > distances[node]) {
                push(`Pop ${node}: ${distance}. We already found a shorter way there, so skip it`, node)
                continue
            }
            done.push(node)
            push(`Pop ${node}, the closest one in the heap at ${distance}`, node)
            for (const edge of edges.filter(({ from }) => from === node)) {
                const total = distance + edge.label
                const isShorter = total < distances[edge.to]
                const before = show(distances[edge.to])
                if (isShorter) {
                    distances[edge.to] = total
                    heap.push([total, edge.to])
                    heap.sort((a, b) => a[0] - b[0] || a[1].localeCompare(b[1]))
                }
                push(`${edge.to} through ${node} is ${distance} + ${edge.label} = ${total}, ${isShorter ? `shorter than ${before}` : `no better than ${before}`}`, node, idOf(edge))
            }
        }
        push('The heap is empty, so every distance is final')
        return frames
    }
}

export const bellmanFord: GraphVisualization = {
    view: 'graph',
    goal: 'Find the shortest distances from A, even with negative edges',
    size: [320, 200],
    build: () => {
        const nodes = place({ A: [45, 100], B: [160, 45], C: [160, 155], D: [275, 100] })
        const edges = ([['C', 'D', 2], ['B', 'C', -3], ['A', 'B', 4], ['A', 'C', 5]] as const)
            .map(([from, to, label]) => ({ from, to, label, directed: true }))
        const distances: Record<string, number> = Object.fromEntries(nodes.map(({ id }) => [id, Infinity]))
        const frames: GraphFrame[] = []
        let round = 0
        distances.A = 0

        const push = (caption: string, activeEdge?: string, visited: string[] = []) => frames.push({
            caption,
            nodes: nodes.map(node => ({ ...node, note: show(distances[node.id]) })),
            edges,
            activeEdge,
            visited,
            walked: [],
            stats: [{ label: 'round', value: `${round} of ${nodes.length - 1}` }]
        })

        push(`With ${nodes.length} nodes, go over every edge ${nodes.length - 1} times`)
        for (round = 1; round < nodes.length; round++) {
            for (const edge of edges) {
                const { from, to, label } = edge
                if (distances[from] === Infinity) {
                    push(`${from} to ${to}: we can't reach ${from} yet, so skip it`, idOf(edge))
                    continue
                }
                const total = distances[from] + label
                const isShorter = total < distances[to]
                const math = `${distances[from]} ${label < 0 ? '-' : '+'} ${Math.abs(label)} = ${total}`
                const before = show(distances[to])
                if (isShorter) distances[to] = total
                push(`${from} to ${to}: ${math}, ${isShorter ? `shorter than ${before}` : `no better than ${before}`}`, idOf(edge))
            }
        }
        round = nodes.length - 1
        push('One more check: a shorter path now means a negative cycle')
        push('Nothing changed, so every distance is final', undefined, nodes.map(({ id }) => id))
        return frames
    }
}

export const kahn: GraphVisualization = {
    view: 'graph',
    goal: 'Put the nodes in an order where every arrow points forward',
    size: [385, 200],
    build: () => {
        const nodes = place({ A: [45, 45], B: [45, 155], C: [150, 45], D: [150, 155], E: [255, 100], F: [345, 100] })
        const edges = [['A', 'C'], ['B', 'C'], ['B', 'D'], ['C', 'E'], ['D', 'E'], ['E', 'F']]
            .map(([from, to]) => ({ from, to, directed: true }))
        const indegree: Record<string, number> = Object.fromEntries(nodes.map(({ id }) => [id, edges.filter(({ to }) => to === id).length]))
        const queue: string[] = []
        const result: string[] = []
        const frames: GraphFrame[] = []

        const push = (caption: string, active?: string, activeEdge?: string) => frames.push({
            caption,
            nodes: nodes.map(node => ({ ...node, note: indegree[node.id] })),
            edges,
            active,
            activeEdge,
            waiting: [...queue],
            visited: [...result],
            strips: [{ label: 'queue', values: [...queue] }, { label: 'result', values: [...result] }]
        })

        push('Count the arrows pointing at each node')
        queue.push(...nodes.map(({ id }) => id).filter(id => !indegree[id]))
        push(`Nothing points at ${queue.join(' or ')}, so they can go first`)
        while (queue.length) {
            const node = queue.shift()!
            result.push(node)
            push(`Take ${node} from the queue and add it to the result`, node)
            for (const edge of edges.filter(({ from }) => from === node)) {
                const count = --indegree[edge.to]
                if (!count) queue.push(edge.to)
                push(count
                    ? `${edge.to} is waiting on ${count} more`
                    : `${edge.to} isn't waiting on anything now, so add it to the queue`, node, idOf(edge))
            }
        }
        push('All 6 nodes made it into the result, so there is no cycle')
        return frames
    }
}

const MST_NODES = place({ A: [45, 100], B: [150, 40], C: [150, 160], D: [260, 40], E: [340, 130] })
const MST_EDGES = ([['C', 'D', 4], ['A', 'B', 1], ['C', 'E', 7], ['A', 'C', 3], ['D', 'E', 6], ['B', 'C', 2], ['B', 'D', 5]] as const)
    .map(([from, to, label]) => ({ from, to, label }))
const MST_SIZE: [number, number] = [385, 200]

export const kruskal: GraphVisualization = {
    view: 'graph',
    goal: 'Connect every node for the lowest total cost',
    size: MST_SIZE,
    build: () => {
        let left = [...MST_EDGES]
        let groups = MST_NODES.map(({ id }) => id)
        const chosen: string[] = []
        const frames: GraphFrame[] = []
        let total = 0

        const push = (caption: string, activeEdge?: string) => frames.push({
            caption,
            nodes: MST_NODES,
            edges: MST_EDGES,
            activeEdge,
            visited: MST_NODES.map(({ id }) => id).filter(id => chosen.some(edge => edge.includes(id))),
            walked: [...chosen],
            stats: [{ label: 'cost', value: total }],
            strips: [
                { label: 'edges', values: left.map(({ from, to, label }) => `${from}${to} ${label}`) },
                { label: 'groups', values: [...groups] }
            ]
        })

        push('Every node starts in a group of its own')
        left.sort((a, b) => a.label - b.label)
        push('Sort the edges, cheapest first')
        while (left.length) {
            const [edge] = left
            const { from, to, label } = edge
            left = left.slice(1)
            const [a, b] = [from, to].map(id => groups.find(group => group.includes(id))!)
            if (a === b) {
                push(`${from}${to} costs ${label}, but they're already connected, so skip it`, idOf(edge))
                continue
            }
            groups = [...groups.filter(group => group !== a && group !== b), [...a, ...b].sort().join('')].sort()
            chosen.push(idOf(edge))
            total += label
            push(`${from}${to} costs ${label} and joins two groups, so keep it`, idOf(edge))
        }
        push(`Every node is connected, for a total cost of ${total}`)
        return frames
    }
}

export const prim: GraphVisualization = {
    view: 'graph',
    goal: 'Grow one tree from A, always adding the cheapest edge out of it',
    size: MST_SIZE,
    build: () => {
        const heap: { cost: number, from: string, to: string }[] = []
        const seen = ['A']
        const chosen: string[] = []
        const frames: GraphFrame[] = []
        let total = 0

        const push = (caption: string, active?: string, activeEdge?: string) => frames.push({
            caption,
            nodes: MST_NODES,
            edges: MST_EDGES,
            active,
            activeEdge,
            waiting: heap.map(({ to }) => to),
            visited: [...seen],
            walked: [...chosen],
            stats: [{ label: 'cost', value: total }],
            strips: [
                { label: 'heap', values: heap.map(({ cost, from, to }) => `${from}${to} ${cost}`) },
                { label: 'seen', values: [...seen] }
            ]
        })
        // the edges from a node to the ones that aren't in the tree yet
        const addEdges = (node: string) => {
            const fresh = MST_EDGES.filter(({ from, to }) => from === node || to === node)
                .map(({ from, to, label }) => ({ cost: label, from: node, to: from === node ? to : from }))
                .filter(({ to }) => !seen.includes(to))
            heap.push(...fresh)
            heap.sort((a, b) => a.cost - b.cost)
            push(fresh.length
                ? `Add the edges from ${node} to ${fresh.map(({ to }) => to).sort().join(' and ')} to the heap`
                : `${node} has no edges to new nodes`, node)
        }

        push('Start the tree with just A')
        addEdges('A')
        while (heap.length) {
            const { cost, from, to } = heap.shift()!
            const edge = edgeBetween(from, to)
            if (seen.includes(to)) {
                push(`${from}${to} is cheapest, but ${to} is in the tree already, so skip it`, undefined, edge)
                continue
            }
            seen.push(to)
            chosen.push(edge)
            total += cost
            push(`${from}${to} is the cheapest at ${cost}, so ${to} joins the tree`, to, edge)
            addEdges(to)
        }
        push(`The heap is empty, and the tree costs ${total}`)
        return frames
    }
}
