import (
    "fmt"
    "strings"
)


type UnionFind struct {
    root []int
}

func NewUnionFind(n int) *UnionFind {
    root := make([]int, n)

    for i := range root {
        root[i] = i
    }

    return &UnionFind{root: root}
}

func (uf *UnionFind) Find(a int) int {
    if a == uf.root[a] {
        return a
    }
    return uf.Find(uf.root[a])
}

func (uf *UnionFind) Union(a, b int) {
    uf.root[uf.Find(a)] = uf.Find(b)
}

func (uf *UnionFind) Connected(a, b int) bool {
    return uf.Find(a) == uf.Find(b)
}

func (uf *UnionFind) String() string {
    components := map[int][]string{}

    for i := range uf.root {
        root := uf.Find(i)
        components[root] = append(components[root], fmt.Sprintf("(%d)", i))
    }

    output := ""

    for _, component := range components {
        output += strings.Join(component, " - ") + "\n"
    }

    return output
}
