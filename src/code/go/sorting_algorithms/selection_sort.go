func selectionSort(arr []int) {
    n := len(arr)

    for i := range n {
        minI := i

        for j := i + 1; j < n; j++ {
            if arr[j] < arr[minI] {
                minI = j
            }
        }

        if minI != i {
            arr[i], arr[minI] = arr[minI], arr[i]
        }
    }
}
