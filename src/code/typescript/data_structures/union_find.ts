class UnionFind {
    private root: number[]

    constructor(n: number) {
        this.root = Array.from({ length: n }, (_, i) => i)
    }

    find(a: number): number {
        return a === this.root[a] ? a : this.find(this.root[a])
    }

    union(a: number, b: number): void {
        this.root[this.find(a)] = this.find(b)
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
