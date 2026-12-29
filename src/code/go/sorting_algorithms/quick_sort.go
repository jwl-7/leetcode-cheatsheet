import "slices"


func quickSort(arr []int) []int {
    n := len(arr)

    if n <= 1 {
        return arr
    }

    pivot := arr[n/2]
    left, middle, right := []int{}, []int{}, []int{}

    for _, num := range arr {
        if num < pivot {
            left = append(left, num)
        } else if num == pivot {
            middle = append(middle, num)
        } else {
            right = append(right, num)
        }
    }

    return slices.Concat(quickSort(left), middle, quickSort(right))
}
