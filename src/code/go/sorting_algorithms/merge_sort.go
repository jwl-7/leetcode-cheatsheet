func mergeSort(arr []int) []int {
    n := len(arr)

    if n <= 1 {
        return arr
    }

    mid := n / 2
    left := mergeSort(arr[:mid])
    right := mergeSort(arr[mid:])

    return merge(left, right)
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
