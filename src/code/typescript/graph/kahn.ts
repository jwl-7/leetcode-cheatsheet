const kahnTopologicalSort = (graph: Map<number, number[]>): number[] => {
    const result: number[] = []
    const indegree = new Map<number, number>()

    for (const node of graph.keys()) {
        indegree.set(node, 0)
    }

    for (const neighbors of graph.values()) {
        for (const neighbor of neighbors) {
            indegree.set(neighbor, indegree.get(neighbor)! + 1)
        }
    }

    const que = [...graph.keys()].filter(node => indegree.get(node) === 0)

    while (que.length) {
        const node = que.shift()!
        result.push(node)

        for (const neighbor of graph.get(node)!) {
            const count = indegree.get(neighbor)! - 1
            indegree.set(neighbor, count)

            if (count === 0) {
                que.push(neighbor)
            }
        }
    }

    return result.length === graph.size ? result : []
}
