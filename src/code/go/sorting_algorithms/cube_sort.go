import "slices"


func cubeSort(arr []int, processors int) {
    n := len(arr)
    subarrays := make([][]int, processors)
    subarraySize := (n + processors - 1) / processors

    for i := range processors {
        start := min(i*subarraySize, n)
        end := min(start+subarraySize, n)
        subarrays[i] = slices.Clone(arr[start:end])
        slices.Sort(subarrays[i])
    }

    for step := range processors {
        for i := step % 2; i < processors-1; i += 2 {
            merged := slices.Concat(subarrays[i], subarrays[i+1])
            slices.Sort(merged)
            mid := min(subarraySize, len(merged))
            subarrays[i] = merged[:mid]
            subarrays[i+1] = merged[mid:]
        }
    }

    copy(arr, slices.Concat(subarrays...))
}
