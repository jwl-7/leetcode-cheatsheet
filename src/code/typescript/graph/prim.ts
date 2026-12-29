type Edge = [weight: number, u: number, v: number]

const primMST = (n: number, edges: Edge[]): Edge[] => {
    const graph: Edge[][] = Array.from({ length: n }, () => [])

    for (const [w, u, v] of edges) {
        graph[u].push([w, u, v])
        graph[v].push([w, v, u])
    }

    const mst: Edge[] = []
    const seen = new Set([0])
    const heap: Edge[] = []

    for (const edge of graph[0]) {
        heapPush(heap, edge)
    }

    while (heap.length) {
        const [w, u, v] = heapPop(heap)

        if (seen.has(v)) {
            continue
        }

        seen.add(v)
        mst.push([w, u, v])

        for (const edge of graph[v]) {
            if (!seen.has(edge[2])) {
                heapPush(heap, edge)
            }
        }
    }

    return mst
}

const heapPush = (heap: Edge[], item: Edge): void => {
    let i = heap.length
    heap.push(item)

    while (i > 0) {
        const parent = Math.floor((i - 1) / 2)

        if (heap[parent][0] <= heap[i][0]) {
            break
        }

        [heap[i], heap[parent]] = [heap[parent], heap[i]]
        i = parent
    }
}

const heapPop = (heap: Edge[]): Edge => {
    const top = heap[0]
    const last = heap.pop()!
    let i = 0

    if (heap.length) {
        heap[0] = last
    }

    while (2 * i + 1 < heap.length) {
        let child = 2 * i + 1

        if (child + 1 < heap.length && heap[child + 1][0] < heap[child][0]) {
            child++
        }

        if (heap[i][0] <= heap[child][0]) {
            break
        }

        [heap[i], heap[child]] = [heap[child], heap[i]]
        i = child
    }

    return top
}
