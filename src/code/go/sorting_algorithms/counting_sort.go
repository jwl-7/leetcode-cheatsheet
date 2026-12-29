import "slices"


func countingSort(arr []int) []int {
    maxNum := slices.Max(arr)
    minNum := slices.Min(arr)
    countRange := maxNum - minNum + 1
    count := make([]int, countRange)
    output := make([]int, len(arr))

    for _, num := range arr {
        count[num-minNum]++
    }

    for i := 1; i < countRange; i++ {
        count[i] += count[i-1]
    }

    for i := len(arr) - 1; i >= 0; i-- {
        num := arr[i]
        output[count[num-minNum]-1] = num
        count[num-minNum]--
    }

    return output
}
