type Entry = [criteria: number, num: number]

const fn = (arr: number[], k: number): number[] => {
    const heap: Entry[] = []

    for (const num of arr) {
        // TODO: logic to push onto heap according to problem's criteria
        heapPush(heap, [CRITERIA, num])

        if (heap.length > k) {
            heapPop(heap)
        }
    }

    return heap.map(([, num]) => num)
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
