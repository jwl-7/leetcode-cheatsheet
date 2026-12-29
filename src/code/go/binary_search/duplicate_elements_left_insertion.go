func fn(arr []int, target int) int {
    left, right := 0, len(arr)

    for left < right {
        mid := left + (right-left)/2

        if arr[mid] >= target {
            right = mid
        } else {
            left = mid + 1
        }
    }

    return left
}
