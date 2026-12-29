func fn(graph [][]int) int {
    stack := []int{START_NODE}
    seen := map[int]bool{START_NODE: true}
    ans := 0

    for len(stack) > 0 {
        node := stack[len(stack)-1]
        stack = stack[:len(stack)-1]
        // TODO: logic
        for _, neighbor := range graph[node] {
            if !seen[neighbor] {
                seen[neighbor] = true
                stack = append(stack, neighbor)
            }
        }
    }

    return ans
}
