import "slices"


func bucketSort(arr []int) []int {
    numBuckets := 10
    minNum := slices.Min(arr)
    maxNum := slices.Max(arr)
    bucketSize := max(float64(maxNum-minNum)/float64(numBuckets), 1)
    buckets := make([][]int, numBuckets)

    for _, num := range arr {
        index := min(int(float64(num-minNum)/bucketSize), numBuckets-1)
        buckets[index] = append(buckets[index], num)
    }

    for _, bucket := range buckets {
        slices.Sort(bucket)
    }

    return slices.Concat(buckets...)
}
