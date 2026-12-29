func insertionSort(arr []int) {
    for i := 1; i < len(arr); i++ {
        key := arr[i]
        j := i

        for j > 0 && key < arr[j-1] {
            arr[j] = arr[j-1]
            j--
        }

        arr[j] = key
    }
}
