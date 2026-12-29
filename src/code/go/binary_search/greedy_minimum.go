func fn(arr []int) int {
    check := func(x int) bool {
        return BOOLEAN
    }

    left := MINIMUM_POSSIBLE_ANSWER
    right := MAXIMUM_POSSIBLE_ANSWER

    for left <= right {
        mid := left + (right-left)/2

        if check(mid) {
            right = mid - 1
        } else {
            left = mid + 1
        }
    }

    return left
}
