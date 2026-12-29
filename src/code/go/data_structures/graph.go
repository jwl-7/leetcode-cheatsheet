import (
    "fmt"
    "strings"
)


type Graph struct {
    graph map[string][]string
}

func NewGraph() *Graph {
    return &Graph{graph: map[string][]string{}}
}

func (g *Graph) AddVertex(vertex string) {
    if _, ok := g.graph[vertex]; !ok {
        g.graph[vertex] = []string{}
    }
}

func (g *Graph) AddEdge(a, b string) {
    g.graph[a] = append(g.graph[a], b)
    g.graph[b] = append(g.graph[b], a)
}

func (g *Graph) GetNeighbors(vertex string) []string {
    return g.graph[vertex]
}

func (g *Graph) String() string {
    var output strings.Builder

    for vertex, neighbors := range g.graph {
        fmt.Fprintf(&output, "%s - %s\n", vertex, strings.Join(neighbors, " - "))
    }

    return output.String()
}
