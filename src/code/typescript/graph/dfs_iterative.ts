const fn = (graph: number[][]): number => {
    const stack = [START_NODE]
    const seen = new Set([START_NODE])
    let ans = 0

    while (stack.length) {
        const node = stack.pop()!
        // TODO: logic
        for (const neighbor of graph[node]) {
            if (!seen.has(neighbor)) {
                seen.add(neighbor)
                stack.push(neighbor)
            }
        }
    }

    return ans
}
