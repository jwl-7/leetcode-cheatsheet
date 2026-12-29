func fn(graph [][]int) int {
    seen := map[int]bool{START_NODE: true}

    var dfs func(node int) int
    dfs = func(node int) int {
        ans := 0
        // TODO: logic
        for _, neighbor := range graph[node] {
            if !seen[neighbor] {
                seen[neighbor] = true
                ans += dfs(neighbor)
            }
        }

        return ans
    }

    return dfs(START_NODE)
}
