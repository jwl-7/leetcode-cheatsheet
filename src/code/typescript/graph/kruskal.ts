type Edge = [weight: number, u: number, v: number]

const kruskalMST = (n: number, edges: Edge[]): Edge[] => {
    const mst: Edge[] = []
    const uf = new UnionFind(n)
    edges.sort((a, b) => a[0] - b[0])

    for (const [w, u, v] of edges) {
        if (!uf.connected(u, v)) {
            uf.union(u, v)
            mst.push([w, u, v])
        }
    }

    return mst
}
