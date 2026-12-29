func shellSort(arr []int) {
    gaps := []int{701, 301, 132, 57, 23, 10, 4, 1}

    for _, gap := range gaps {
        for i := gap; i < len(arr); i++ {
            tmp := arr[i]
            j := i

            for j >= gap && arr[j-gap] > tmp {
                arr[j] = arr[j-gap]
                j -= gap
            }

            arr[j] = tmp
        }
    }
}
