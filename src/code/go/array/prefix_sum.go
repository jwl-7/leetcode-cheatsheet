func fn(arr []int) []int {
    prefix := []int{arr[0]}

    for i := 1; i < len(arr); i++ {
        prefix = append(prefix, prefix[i-1]+arr[i])
    }

    return prefix
}
