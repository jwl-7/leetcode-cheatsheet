func kahnTopologicalSort(graph map[int][]int) []int {
    result := []int{}
    que := []int{}
    indegree := map[int]int{}

    for _, neighbors := range graph {
        for _, neighbor := range neighbors {
            indegree[neighbor]++
        }
    }

    for node := range graph {
        if indegree[node] == 0 {
            que = append(que, node)
        }
    }

    for len(que) > 0 {
        node := que[0]
        que = que[1:]
        result = append(result, node)

        for _, neighbor := range graph[node] {
            indegree[neighbor]--

            if indegree[neighbor] == 0 {
                que = append(que, neighbor)
            }
        }
    }

    if len(result) != len(graph) {
        return []int{}
    }

    return result
}
