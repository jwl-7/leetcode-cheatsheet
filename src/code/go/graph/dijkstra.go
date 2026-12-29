import (
    "container/heap"
    "math"
)


type Edge struct {
    node, weight int
}

type MinHeap []Edge

func (h MinHeap) Len() int           { return len(h) }
func (h MinHeap) Less(i, j int) bool { return h[i].weight < h[j].weight }
func (h MinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *MinHeap) Push(x any)        { *h = append(*h, x.(Edge)) }
func (h *MinHeap) Pop() any {
    last := (*h)[len(*h)-1]
    *h = (*h)[:len(*h)-1]
    return last
}

func dijkstras(graph [][]Edge, source int) []int {
    distances := make([]int, len(graph))

    for i := range distances {
        distances[i] = math.MaxInt
    }

    distances[source] = 0
    h := &MinHeap{{source, 0}}

    for h.Len() > 0 {
        curr := heap.Pop(h).(Edge)

        if curr.weight > distances[curr.node] {
            continue
        }

        for _, next := range graph[curr.node] {
            dist := curr.weight + next.weight

            if dist < distances[next.node] {
                distances[next.node] = dist
                heap.Push(h, Edge{next.node, dist})
            }
        }
    }

    return distances
}
