const countingSort = (arr: number[]): number[] => {
    const maxNum = Math.max(...arr)
    const minNum = Math.min(...arr)
    const countRange = maxNum - minNum + 1
    const count: number[] = new Array(countRange).fill(0)
    const output: number[] = new Array(arr.length).fill(0)

    for (const num of arr) {
        count[num - minNum]++
    }

    for (let i = 1; i < countRange; i++) {
        count[i] += count[i - 1]
    }

    for (let i = arr.length - 1; i >= 0; i--) {
        const num = arr[i]
        output[count[num - minNum] - 1] = num
        count[num - minNum]--
    }

    return output
}
