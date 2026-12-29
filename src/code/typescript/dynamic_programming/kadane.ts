const kadane = (arr: number[]): number => {
    let currSub = arr[0]
    let maxSub = arr[0]

    for (const num of arr.slice(1)) {
        currSub = Math.max(currSub + num, num)
        maxSub = Math.max(maxSub, currSub)
    }

    return maxSub
}
