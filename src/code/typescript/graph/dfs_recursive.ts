const fn = (graph: number[][]): number => {
    const seen = new Set([START_NODE])

    const dfs = (node: number): number => {
        let ans = 0
        // TODO: logic
        for (const neighbor of graph[node]) {
            if (!seen.has(neighbor)) {
                seen.add(neighbor)
                ans += dfs(neighbor)
            }
        }

        return ans
    }

    return dfs(START_NODE)
}
