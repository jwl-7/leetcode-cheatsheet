func fn(arr []int, k int) int {
    counts := map[int]int{0: 1}
    ans, curr := 0, 0

    for _, num := range arr {
        // TODO: logic to change curr
        ans += counts[curr-k]
        counts[curr]++
    }

    return ans
}
