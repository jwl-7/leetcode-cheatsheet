const cubeSort = (arr: number[], processors: number): void => {
    const n = arr.length
    const subarrays: number[][] = []
    const subarraySize = Math.ceil(n / processors)

    for (let i = 0; i < processors; i++) {
        const subarray = arr.slice(i * subarraySize, (i + 1) * subarraySize)
        subarray.sort((a, b) => a - b)
        subarrays.push(subarray)
    }

    for (let step = 0; step < processors; step++) {
        for (let i = step % 2; i < processors - 1; i += 2) {
            const merged = subarrays[i].concat(subarrays[i + 1])
            merged.sort((a, b) => a - b)
            subarrays[i] = merged.slice(0, subarraySize)
            subarrays[i + 1] = merged.slice(subarraySize)
        }
    }

    arr.splice(0, n, ...subarrays.flat())
}
