func fn(arr []int) int {
    stack := []int{}
    ans := 0

    for _, num := range arr {
        for len(stack) > 0 && stack[len(stack)-1] < num {
            // TODO: logic
            stack = stack[:len(stack)-1]
        }
        stack = append(stack, num)
    }

    return ans
}
