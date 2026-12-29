func fn(graph [][]int) int {
    que := []int{START_NODE}
    seen := map[int]bool{START_NODE: true}
    ans := 0

    for len(que) > 0 {
        node := que[0]
        que = que[1:]
        // TODO: logic
        for _, neighbor := range graph[node] {
            if !seen[neighbor] {
                seen[neighbor] = true
                que = append(que, neighbor)
            }
        }
    }

    return ans
}
