class HashMap<T> {
    private size = 100000
    private bucket: (T | null)[] = new Array(this.size).fill(null)

    private hash(key: number): number {
        return key % this.size
    }

    setItem(key: number, value: T): void {
        this.bucket[this.hash(key)] = value
    }

    getItem(key: number): T | null {
        return this.bucket[this.hash(key)]
    }

    deleteItem(key: number): void {
        this.bucket[this.hash(key)] = null
    }
}
