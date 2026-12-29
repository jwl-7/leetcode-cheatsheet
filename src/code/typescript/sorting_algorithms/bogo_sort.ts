const bogoSort = (arr: number[]): void => {
    while (!isSorted(arr)) {
        shuffle(arr)
    }
}

const isSorted = (arr: number[]): boolean => {
    return arr.every((num, i) => i === 0 || arr[i - 1] <= num)
}

const shuffle = (arr: number[]): void => {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        const tmp = arr[i]
        arr[i] = arr[j]
        arr[j] = tmp
    }
}
