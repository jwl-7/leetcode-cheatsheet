const insertionSort = (arr: number[]): void => {
    for (let i = 1; i < arr.length; i++) {
        const key = arr[i]
        let j = i

        while (j > 0 && key < arr[j - 1]) {
            arr[j] = arr[j - 1]
            j--
        }

        arr[j] = key
    }
}
