class UnionFind {
    private root: number[]
    private rank: number[]

    constructor(n: number) {
        this.root = Array.from({ length: n }, (_, i) => i)
        this.rank = new Array(n).fill(1)
    }

    find(a: number): number {
        return a === this.root[a] ? a : this.find(this.root[a])
    }

    union(a: number, b: number): void {
        const rootA = this.find(a)
        const rootB = this.find(b)

        if (rootA !== rootB) {
            if (this.rank[rootA] < this.rank[rootB]) {
                this.root[rootA] = rootB
            } else if (this.rank[rootA] > this.rank[rootB]) {
                this.root[rootB] = rootA
            } else {
                this.root[rootB] = rootA
                this.rank[rootA]++
            }
        }
    }

    connected(a: number, b: number): boolean {
        return this.find(a) === this.find(b)
    }

    toString(): string {
        const components = new Map<number, number[]>()

        for (let i = 0; i < this.root.length; i++) {
            const root = this.find(i)
            components.set(root, [...(components.get(root) ?? []), i])
        }

        return [...components.values()]
            .map(component => component.map(node => `(${node})`).join(' - '))
            .join('\n')
    }
}
