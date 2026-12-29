import "container/heap"


type Edge struct {
    w, u, v int
}

type MinHeap []Edge

func (h MinHeap) Len() int           { return len(h) }
func (h MinHeap) Less(i, j int) bool { return h[i].w < h[j].w }
func (h MinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *MinHeap) Push(x any)        { *h = append(*h, x.(Edge)) }
func (h *MinHeap) Pop() any {
    last := (*h)[len(*h)-1]
    *h = (*h)[:len(*h)-1]
    return last
}

func primMST(n int, edges []Edge) []Edge {
    graph := make([][]Edge, n)

    for _, e := range edges {
        graph[e.u] = append(graph[e.u], Edge{e.w, e.u, e.v})
        graph[e.v] = append(graph[e.v], Edge{e.w, e.v, e.u})
    }

    mst := []Edge{}
    seen := make([]bool, n)
    seen[0] = true
    h := &MinHeap{}

    for _, e := range graph[0] {
        heap.Push(h, e)
    }

    for h.Len() > 0 {
        curr := heap.Pop(h).(Edge)

        if seen[curr.v] {
            continue
        }

        seen[curr.v] = true
        mst = append(mst, curr)

        for _, e := range graph[curr.v] {
            if !seen[e.v] {
                heap.Push(h, e)
            }
        }
    }

    return mst
}
