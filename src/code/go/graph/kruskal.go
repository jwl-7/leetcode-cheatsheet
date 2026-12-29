import "slices"


type Edge struct {
    w, u, v int
}

func kruskalMST(n int, edges []Edge) []Edge {
    mst := []Edge{}
    uf := NewUnionFind(n)

    slices.SortFunc(edges, func(a, b Edge) int {
        return a.w - b.w
    })

    for _, e := range edges {
        if !uf.Connected(e.u, e.v) {
            uf.Union(e.u, e.v)
            mst = append(mst, e)
        }
    }

    return mst
}
