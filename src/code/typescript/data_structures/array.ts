class FixedArray<T> {
    private data: (T | null)[]

    constructor(size: number) {
        this.data = new Array(size).fill(null)
    }

    getItem(index: number): T | null {
        return this.data[index]
    }

    setItem(index: number, value: T): void {
        this.data[index] = value
    }

    get length(): number {
        return this.data.length
    }

    toString(): string {
        return `[${this.data.join(', ')}]`
    }
}
