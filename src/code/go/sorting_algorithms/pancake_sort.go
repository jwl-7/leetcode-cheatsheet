func pancakeSort(arr []int) {
    for size := len(arr); size > 1; size-- {
        maxIdx := findMaxIndex(arr, size)

        if maxIdx != size-1 {
            flip(arr, maxIdx)
            flip(arr, size-1)
        }
    }
}

func flip(arr []int, i int) {
    left := 0

    for left < i {
        arr[left], arr[i] = arr[i], arr[left]
        left++
        i--
    }
}

func findMaxIndex(arr []int, n int) int {
    maxIdx := 0

    for i := range n {
        if arr[i] > arr[maxIdx] {
            maxIdx = i
        }
    }

    return maxIdx
}
