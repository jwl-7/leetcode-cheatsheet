const fn = (arr: number[]): number[] => {
    const prefix = [arr[0]]

    for (let i = 1; i < arr.length; i++) {
        prefix.push(prefix[i - 1] + arr[i])
    }

    return prefix
}
