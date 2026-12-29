import "math"


type Edge struct {
    u, v, w int
}

func bellmanFord(n int, edges []Edge, source int) []int {
    distances := make([]int, n)

    for i := range distances {
        distances[i] = math.MaxInt
    }

    distances[source] = 0

    for range n - 1 {
        for _, e := range edges {
            if distances[e.u] != math.MaxInt && distances[e.u]+e.w < distances[e.v] {
                distances[e.v] = distances[e.u] + e.w
            }
        }
    }

    for _, e := range edges {
        if distances[e.u] != math.MaxInt && distances[e.u]+e.w < distances[e.v] {
            return []int{}
        }
    }

    return distances
}
