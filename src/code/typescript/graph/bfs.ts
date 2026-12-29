const fn = (graph: number[][]): number => {
    const que = [START_NODE]
    const seen = new Set([START_NODE])
    let ans = 0

    while (que.length) {
        const node = que.shift()!
        // TODO: logic
        for (const neighbor of graph[node]) {
            if (!seen.has(neighbor)) {
                seen.add(neighbor)
                que.push(neighbor)
            }
        }
    }

    return ans
}
