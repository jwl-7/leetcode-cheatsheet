type Entry = [distance: number, node: number]

const dijkstras = (graph: [number, number][][], source: number): number[] => {
    const distances: number[] = new Array(graph.length).fill(Infinity)
    distances[source] = 0
    const heap: Entry[] = [[0, source]]

    while (heap.length) {
        const [currDist, node] = heapPop(heap)

        if (currDist > distances[node]) {
            continue
        }

        for (const [neighbor, weight] of graph[node]) {
            const dist = currDist + weight

            if (dist < distances[neighbor]) {
                distances[neighbor] = dist
                heapPush(heap, [dist, neighbor])
            }
        }
    }

    return distances
}

const heapPush = (heap: Entry[], item: Entry): void => {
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

const heapPop = (heap: Entry[]): Entry => {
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
