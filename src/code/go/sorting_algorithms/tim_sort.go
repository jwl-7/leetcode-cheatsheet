func timSort(arr []int) []int {
    n := len(arr)
    minRun := 32

    for start := 0; start < n; start += minRun {
        end := min(start+minRun-1, n-1)
        insertionSort(arr, start, end)
    }

    for size := minRun; size < n; size *= 2 {
        for left := 0; left < n; left += 2 * size {
            mid := min(left+size, n)
            right := min(left+2*size, n)
            copy(arr[left:right], merge(arr[left:mid], arr[mid:right]))
        }
    }

    return arr
}

func insertionSort(arr []int, left, right int) {
    for i := left + 1; i <= right; i++ {
        key := arr[i]
        j := i

        for j > left && key < arr[j-1] {
            arr[j] = arr[j-1]
            j--
        }

        arr[j] = key
    }
}

func merge(left, right []int) []int {
    output := make([]int, 0, len(left)+len(right))
    i, j := 0, 0

    for i < len(left) && j < len(right) {
        if left[i] <= right[j] {
            output = append(output, left[i])
            i++
        } else {
            output = append(output, right[j])
            j++
        }
    }

    output = append(output, left[i:]...)
    return append(output, right[j:]...)
}
