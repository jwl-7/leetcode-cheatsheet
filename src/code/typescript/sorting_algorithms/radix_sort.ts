const radixSort = (arr: number[]): void => {
    const maxVal = Math.max(...arr)

    for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10) {
        countingSort(arr, exp)
    }
}

const countingSort = (arr: number[], exp: number): void => {
    const n = arr.length
    const output: number[] = new Array(n).fill(0)
    const count: number[] = new Array(10).fill(0)

    for (const num of arr) {
        count[Math.floor(num / exp) % 10]++
    }

    for (let i = 1; i < 10; i++) {
        count[i] += count[i - 1]
    }

    for (let i = n - 1; i >= 0; i--) {
        const digit = Math.floor(arr[i] / exp) % 10
        output[count[digit] - 1] = arr[i]
        count[digit]--
    }

    for (let i = 0; i < n; i++) {
        arr[i] = output[i]
    }
}
