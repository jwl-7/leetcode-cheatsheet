const bucketSort = (arr: number[]): number[] => {
    const numBuckets = 10
    const minNum = Math.min(...arr)
    const maxNum = Math.max(...arr)
    const bucketSize = (maxNum - minNum) / numBuckets || 1
    const buckets: number[][] = Array.from({ length: numBuckets }, () => [])

    for (const num of arr) {
        const index = Math.min(Math.floor((num - minNum) / bucketSize), numBuckets - 1)
        buckets[index].push(num)
    }

    return buckets.flatMap(bucket => bucket.sort((a, b) => a - b))
}
