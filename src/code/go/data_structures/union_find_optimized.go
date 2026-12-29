import (
    "fmt"
    "strings"
)


type UnionFind struct {
    root []int
    rank []int
}

func NewUnionFind(n int) *UnionFind {
    root := make([]int, n)
    rank := make([]int, n)

    for i := range n {
        root[i] = i
        rank[i] = 1
    }

    return &UnionFind{root: root, rank: rank}
}

func (uf *UnionFind) Find(a int) int {
    if a == uf.root[a] {
        return a
    }
    return uf.Find(uf.root[a])
}

func (uf *UnionFind) Union(a, b int) {
    rootA := uf.Find(a)
    rootB := uf.Find(b)

    if rootA != rootB {
        if uf.rank[rootA] < uf.rank[rootB] {
            uf.root[rootA] = rootB
        } else if uf.rank[rootA] > uf.rank[rootB] {
            uf.root[rootB] = rootA
        } else {
            uf.root[rootB] = rootA
            uf.rank[rootA]++
        }
    }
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
