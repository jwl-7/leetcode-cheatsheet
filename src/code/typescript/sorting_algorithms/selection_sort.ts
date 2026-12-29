const selectionSort = (arr: number[]): void => {
    const n = arr.length

    for (let i = 0; i < n; i++) {
        let minI = i

        for (let j = i + 1; j < n; j++) {
            if (arr[j] < arr[minI]) {
                minI = j
            }
        }

        if (minI !== i) {
            [arr[i], arr[minI]] = [arr[minI], arr[i]]
        }
    }
}
