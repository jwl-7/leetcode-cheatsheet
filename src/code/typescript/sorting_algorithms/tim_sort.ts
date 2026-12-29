const timSort = (arr: number[]): number[] => {
    const n = arr.length
    const minRun = 32

    for (let start = 0; start < n; start += minRun) {
        const end = Math.min(start + minRun - 1, n - 1)
        insertionSort(arr, start, end)
    }

    for (let size = minRun; size < n; size *= 2) {
        for (let left = 0; left < n; left += 2 * size) {
            const mid = Math.min(left + size, n)
            const right = Math.min(left + 2 * size, n)
            const merged = merge(arr.slice(left, mid), arr.slice(mid, right))
            arr.splice(left, right - left, ...merged)
        }
    }

    return arr
}

const insertionSort = (arr: number[], left: number, right: number): void => {
    for (let i = left + 1; i <= right; i++) {
        const key = arr[i]
        let j = i

        while (j > left && key < arr[j - 1]) {
            arr[j] = arr[j - 1]
            j--
        }

        arr[j] = key
    }
}

const merge = (left: number[], right: number[]): number[] => {
    const output: number[] = []
    let i = 0
    let j = 0

    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) {
            output.push(left[i])
            i++
        } else {
            output.push(right[j])
            j++
        }
    }

    return [...output, ...left.slice(i), ...right.slice(j)]
}
