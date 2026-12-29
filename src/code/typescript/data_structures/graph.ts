class Graph {
    private graph = new Map<string, string[]>()

    addVertex(vertex: string): void {
        if (!this.graph.has(vertex)) {
            this.graph.set(vertex, [])
        }
    }

    addEdge(a: string, b: string): void {
        this.addVertex(a)
        this.addVertex(b)
        this.graph.get(a)!.push(b)
        this.graph.get(b)!.push(a)
    }

    getNeighbors(vertex: string): string[] {
        return this.graph.get(vertex) ?? []
    }

    toString(): string {
        let output = ''

        for (const [vertex, neighbors] of this.graph) {
            output += `${vertex} - ${neighbors.join(' - ')}\n`
        }

        return output
    }
}
