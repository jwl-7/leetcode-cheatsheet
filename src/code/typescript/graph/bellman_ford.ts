const bellmanFord = (n: number, edges: [number, number, number][], source: number): number[] => {
    const distances: number[] = new Array(n).fill(Infinity)
    distances[source] = 0

    for (let i = 0; i < n - 1; i++) {
        for (const [u, v, w] of edges) {
            if (distances[u] + w < distances[v]) {
                distances[v] = distances[u] + w
            }
        }
    }

    for (const [u, v, w] of edges) {
        if (distances[u] + w < distances[v]) {
            return []
        }
    }

    return distances
}
