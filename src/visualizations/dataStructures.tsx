import {
    ArrayFrame,
    ArrayVisualization,
    GraphFrame,
    GraphNode,
    GraphVisualization,
    ListFrame,
    ListVisualization
} from './types'

export const array: ArrayVisualization = {
    view: 'array',
    goal: 'Read and write any slot directly by its index',
    build: () => {
        const values: (number | null)[] = Array(5).fill(null)
        const frames: ArrayFrame[] = []
        const push = (caption: string, index?: number, found?: number[]) => frames.push({
            caption,
            values: [...values],
            found,
            pointers: index === undefined ? [] : [{ label: String(index), index }]
        })
        const set = (index: number, value: number) => {
            values[index] = value
            push(`Set index ${index} to ${value}`, index)
        }

        push('Make an array of size 5, with every slot empty')
        set(0, 7)
        set(3, 4)
        set(1, 9)
        push('Get index 3. No searching, it goes straight there', 3, [3])
        set(3, 6)
        push(`The length is ${values.length}, counting the empty slots`)
        return frames
    }
}

export const hashMap: ArrayVisualization = {
    view: 'array',
    goal: 'Turn each key into a bucket number (8 buckets here, not 100,000)',
    build: () => {
        const size = 8
        const buckets: (string | null)[] = Array(size).fill(null)
        const frames: ArrayFrame[] = []

        const push = (caption: string, key?: number, found?: number[]) => frames.push({
            caption,
            values: [...buckets],
            found,
            pointers: key === undefined ? [] : [{ label: 'hash', index: key % size }],
            stats: [{ label: 'key', value: key ?? '-' }]
        })
        const set = (key: number, value: string) => {
            push(`Set ${key} to ${value}. ${key} % ${size} is ${key % size}, so use bucket ${key % size}`, key)
            buckets[key % size] = value
            push(`Put ${value} in bucket ${key % size}`, key)
        }

        push('Every bucket starts empty')
        set(12, 'x')
        set(7, 'y')
        set(17, 'z')
        push('Get 7. The same math leads back to bucket 7', 7)
        push('There it is: y, without looking anywhere else', 7, [7])
        push('Delete 12. That was bucket 4', 12)
        buckets[4] = null
        push('Empty the bucket, and 12 is gone', 12)
        return frames
    }
}

// one script for both lists, the doubly linked one also keeps the prev arrows
const buildList = (isDoubly: boolean) => {
    let values: number[] = []
    let ids: number[] = []
    let next: number[] = []
    let prev: number[] = []
    let head = 0
    const frames: ListFrame[] = []

    const push = (caption: string, pointers: ListFrame['pointers'] = [], found?: number[]) => frames.push({
        caption,
        values: [...values],
        ids: [...ids],
        next: [...next],
        prev: isDoubly ? [...prev] : undefined,
        found,
        pointers: [{ label: 'head', index: head }, ...pointers]
    })

    const append = (value: number) => {
        const index = values.length
        for (let curr = 0; curr < index; curr++) {
            push(curr < index - 1 ? `Append ${value}. Walk to the last node` : `${values[curr]} has no next node, so ${value} goes here`, [{ label: 'curr', index: curr }])
        }
        values = [...values, value]
        ids = [...ids, value]
        next = [...next, index + 1]
        prev = [...prev, index - 1]
        push(index
            ? `Point ${values[index - 1]} at ${value}${isDoubly ? `, and ${value} back at ${values[index - 1]}` : ''}`
            : `Append ${value}. The list is empty, so it becomes the head`)
    }

    push('Start with an empty list')
    ;[1, 2, 3].forEach(append)

    push('Delete 2. Start looking at the head', [{ label: 'curr', index: 0 }])
    const found = [...(isDoubly ? [] : [{ label: 'prev', index: 0 }]), { label: 'curr', index: 1 }]
    push('This is the one', found)
    next[0] = 2
    push('Point 1 past it, at 3', found)
    if (isDoubly) {
        prev[2] = 0
        push('And point 3 back at 1', found)
    }
    values = [1, 3]
    ids = [1, 3]
    next = [1, 2]
    prev = [-1, 0]
    push('Nothing leads to 2 anymore, so it is gone')

    append(4)

    push('Now reverse the list, starting at the head', [{ label: 'curr', index: 0 }])
    values.forEach((value, index) => {
        next[index] = index - 1
        prev[index] = index + 1
        push(isDoubly ? `Swap the two arrows of ${value}` : `Point ${value} back at ${index ? values[index - 1] : 'null'}`, [{ label: 'curr', index }])
    })
    head = values.length - 1
    push(`${values[head]} is the new head, so the list is reversed`, [], [...values.keys()])
    return frames
}

export const linkedList: ListVisualization = {
    view: 'list',
    goal: 'Append, delete and reverse by changing where nodes point',
    slots: 3,
    build: () => buildList(false)
}

export const doublyLinkedList: ListVisualization = {
    view: 'list',
    goal: 'Like a linked list, but every node also points back',
    slots: 3,
    build: () => buildList(true)
}

interface TreeNode extends GraphNode {
    left?: string
    right?: string
}

// how far a child sits from its parent, by the child's depth
const SPREAD = [0, 90, 48, 27]
const LEVEL = 58

const setUpTree = () => {
    const nodes: TreeNode[] = []
    const frames: GraphFrame[] = []
    const find = (id: string) => nodes.find(node => node.id === id)!

    const push = (caption: string, active?: number, waiting: number[] = [], visited: number[] = []) => frames.push({
        caption,
        nodes: [...nodes],
        edges: nodes.flatMap(({ id, left, right }) => [left, right].flatMap(to => to ? [{ from: id, to }] : [])),
        active: active === undefined ? undefined : String(active),
        waiting: waiting.map(String),
        visited: visited.map(String),
        walked: []
    })
    const add = (value: number, parent?: TreeNode, side?: 'left' | 'right') => {
        const depth = parent ? (parent.y - 28) / LEVEL + 1 : 0
        const x = parent ? parent.x + (side === 'left' ? -1 : 1) * SPREAD[depth] : 195
        nodes.push({ id: String(value), label: value, x, y: 28 + depth * LEVEL })
        if (parent && side) parent[side] = String(value)
    }
    return { nodes, frames, find, push, add }
}

export const binaryTree: GraphVisualization = {
    view: 'graph',
    goal: 'Insert into the first free side, or go left if both are taken',
    size: [360, 230],
    build: () => {
        const { nodes, frames, find, push, add } = setUpTree()

        push('Start with an empty tree')
        for (let value = 1; value <= 7; value++) {
            if (!nodes.length) {
                add(value)
                push(`Insert ${value}. The tree is empty, so it becomes the root`, value)
                continue
            }
            let node = nodes[0]
            while (node.left && node.right) {
                push(`Insert ${value}. Both sides of ${node.label} are taken, so go left`, Number(node.id))
                node = find(node.left)
            }
            const side = node.left ? 'right' : 'left'
            add(value, node, side)
            push(`${node.label} has room on the ${side}, so ${value} goes there`, value)
        }
        push('It keeps going left, so the tree ends up lopsided', undefined, [], nodes.map(({ id }) => Number(id)))
        return frames
    }
}

export const binarySearchTree: GraphVisualization = {
    view: 'graph',
    goal: 'Insert smaller numbers to the left and the rest to the right',
    size: [360, 230],
    build: () => {
        const { nodes, frames, find, push, add } = setUpTree()

        push('Start with an empty tree')
        for (const value of [8, 3, 10, 1, 6, 14, 4]) {
            if (!nodes.length) {
                add(value)
                push(`Insert ${value}. The tree is empty, so it becomes the root`, value)
                continue
            }
            let node = nodes[0]
            for (;;) {
                const side = value < Number(node.id) ? 'left' : 'right'
                const child = node[side]
                push(`Insert ${value}. It's ${side === 'left' ? 'less' : 'more'} than ${node.label}, so go ${side}`, Number(node.id))
                if (!child) {
                    add(value, node, side)
                    push(`Nothing there yet, so ${value} goes ${side} of ${node.label}`, value)
                    break
                }
                node = find(child)
            }
        }
        push('Smaller numbers are always left, bigger ones right', undefined, [], nodes.map(({ id }) => Number(id)))
        return frames
    }
}

export const graph: GraphVisualization = {
    view: 'graph',
    goal: 'Store each vertex with a list of its neighbors',
    size: [360, 170],
    build: () => {
        const spots: Record<string, [number, number]> = { A: [100, 35], B: [260, 35], C: [100, 135], D: [260, 135] }
        const neighbors: Record<string, string[]> = {}
        const frames: GraphFrame[] = []

        const push = (caption: string, activeEdge?: string, active?: string, visited: string[] = []) => frames.push({
            caption,
            nodes: Object.keys(neighbors).map(id => ({ id, label: id, x: spots[id][0], y: spots[id][1] })),
            edges: Object.entries(neighbors).flatMap(([from, others]) => others.filter(to => to > from).map(to => ({ from, to }))),
            active,
            activeEdge,
            visited,
            walked: [],
            strips: Object.keys(spots).map(id => ({ label: id, values: [...(neighbors[id] ?? [])] }))
        })
        const addEdge = (a: string, b: string) => {
            const added = [a, b].filter(vertex => !neighbors[vertex])
            for (const vertex of added) neighbors[vertex] = []
            if (added.length) push(`Edge ${a} to ${b}: add ${added.join(' and ')} first`)
            neighbors[a].push(b)
            neighbors[b].push(a)
            push(`Put ${b} in the list of ${a}, and ${a} in the list of ${b}`, `${a}-${b}`)
        }

        push('Start with an empty graph')
        addEdge('A', 'B')
        addEdge('A', 'C')
        addEdge('B', 'D')
        addEdge('C', 'D')
        push(`The neighbors of D are right there in its list: ${neighbors.D.join(' and ')}`, undefined, 'D', neighbors.D)
        return frames
    }
}

export const trie: GraphVisualization = {
    view: 'graph',
    goal: 'Store words letter by letter, sharing the same beginnings',
    size: [360, 230],
    build: () => {
        const spots: Record<string, [number, number]> = {
            '': [180, 28], c: [120, 86], ca: [120, 144], car: [70, 202], cat: [170, 202], d: [250, 86], do: [250, 144]
        }
        const nodes: GraphNode[] = []
        const words: string[] = []
        const frames: GraphFrame[] = []
        const idOf = (prefix: string) => prefix || 'root'
        const has = (prefix: string) => nodes.some(({ id }) => id === idOf(prefix))
        const add = (prefix: string) => {
            const [x, y] = spots[prefix]
            nodes.push({ id: idOf(prefix), label: prefix.slice(-1) || '-', x, y })
        }

        const push = (caption: string, active: string, waiting: string[] = []) => frames.push({
            caption,
            nodes: [...nodes],
            edges: nodes.filter(({ id }) => id !== 'root').map(({ id }) => ({ from: idOf(id.slice(0, -1)), to: id })),
            active: idOf(active),
            waiting: waiting.map(idOf),
            visited: [...words],
            walked: [],
            strips: [{ label: 'words', values: [...words] }]
        })
        const insert = (word: string) => {
            for (let end = 1; end <= word.length; end++) {
                const prefix = word.slice(0, end)
                const isNew = !has(prefix)
                if (isNew) add(prefix)
                push(`Insert ${word}. ${isNew ? `Add a node for ${word[end - 1]}` : `There's already a node for ${word[end - 1]}`}`, prefix)
            }
            words.push(word)
            push(`Mark the last node, because ${word} ends here`, word)
        }
        const walk = (action: string, word: string) => {
            const passed: string[] = []
            for (let end = 1; end <= word.length; end++) {
                const prefix = word.slice(0, end)
                push(`${action} ${word}. Follow ${word[end - 1]}`, prefix, [...passed])
                passed.push(prefix)
            }
            return passed
        }

        add('')
        push('Start with an empty root', '')
        insert('car')
        insert('cat')
        insert('do')
        push('cat ends on a marked node, so it was found', 'cat', walk('Search for', 'cat'))
        push("ca isn't marked, so it's only the start of a word", 'ca', walk('Search for', 'ca'))
        return frames
    }
}

// the same unions for both, to show what ranks do to the shape
const unionFindTree = (isOptimized: boolean, size: [number, number], spots: [number, number][]): GraphVisualization => ({
    view: 'graph',
    goal: isOptimized ? 'Join groups, always putting the lower rank under the higher one' : 'Join groups by pointing one root at the other',
    size,
    build: () => {
        const root = spots.map((_, index) => index)
        const rank = spots.map(() => 1)
        const nodes = spots.map(([x, y], index) => ({ id: String(index), label: index, x, y }))
        const frames: GraphFrame[] = []

        const push = (caption: string, active?: number, waiting: number[] = [], visited: number[] = []) => frames.push({
            caption,
            nodes,
            edges: root.flatMap((parent, index) => parent === index ? [] : [{ from: String(index), to: String(parent), directed: true }]),
            active: active === undefined ? undefined : String(active),
            waiting: waiting.map(String),
            visited: visited.map(String),
            walked: [],
            strips: [{ label: 'root', values: [...root] }, ...(isOptimized ? [{ label: 'rank', values: [...rank] }] : [])]
        })
        const pathFrom = (node: number): number[] => root[node] === node ? [node] : [node, ...pathFrom(root[node])]
        const last = (path: number[]) => path[path.length - 1]

        const union = (a: number, b: number) => {
            const [pathA, pathB] = [pathFrom(a), pathFrom(b)]
            const [rootA, rootB] = [last(pathA), last(pathB)]
            push(`Union ${a} and ${b}. Their roots are ${rootA} and ${rootB}`, undefined, [...pathA, ...pathB])

            if (!isOptimized) {
                root[rootA] = rootB
                push(`Point ${rootA} at ${rootB}`, rootB)
            } else if (rank[rootA] < rank[rootB]) {
                root[rootA] = rootB
                push(`${rootA} has the lower rank, so point it at ${rootB}`, rootB)
            } else if (rank[rootA] > rank[rootB]) {
                root[rootB] = rootA
                push(`${rootB} has the lower rank, so point it at ${rootA}`, rootA)
            } else {
                root[rootB] = rootA
                rank[rootA]++
                push(`Same rank, so point ${rootB} at ${rootA} and raise the rank of ${rootA}`, rootA)
            }
        }

        push('Every node starts as its own root')
        union(0, 1)
        union(0, 2)
        union(0, 3)
        if (isOptimized) union(4, 0)
        else union(0, 4)

        const path = pathFrom(isOptimized ? 3 : 0)
        path.forEach((node, index) => push(
            index === path.length - 1 ? `${node} points at itself, so it's the root` : `Find ${path[0]}. ${node} points at ${root[node]}`,
            node,
            path.slice(0, index)
        ))
        push(isOptimized
            ? `Every node is one step from the root, so finds stay fast`
            : `That took ${path.length - 1} steps. Ranks prevent long chains like this`, undefined, [], path)
        push(`${path[0]} and 5 have different roots, so they aren't connected`, undefined, [last(path), 5])
        return frames
    }
})

export const unionFind = unionFindTree(false, [440, 70], [[40, 35], [112, 35], [184, 35], [256, 35], [328, 35], [400, 35]])
export const unionFindOptimized = unionFindTree(true, [360, 170], [[150, 35], [45, 130], [115, 130], [185, 130], [255, 130], [320, 35]])
