const mergeSort = (arr: number[]): number[] => {
    const n = arr.length

    if (n <= 1) {
        return arr
    }

    const mid = Math.floor(n / 2)
    const left = mergeSort(arr.slice(0, mid))
    const right = mergeSort(arr.slice(mid))

    return merge(left, right)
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
