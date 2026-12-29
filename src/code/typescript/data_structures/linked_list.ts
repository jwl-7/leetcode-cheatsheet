class ListNode<T> {
    next: ListNode<T> | null = null

    constructor(public data: T) {}

    toString(): string {
        return `[${this.data}]`
    }
}

class LinkedList<T> {
    head: ListNode<T> | null = null

    append(data: T): void {
        if (!this.head) {
            this.head = new ListNode(data)
            return
        }

        let curr = this.head

        while (curr.next) {
            curr = curr.next
        }

        curr.next = new ListNode(data)
    }

    delete(data: T): void {
        let prev: ListNode<T> | null = null
        let curr = this.head

        while (curr) {
            if (curr.data === data) {
                if (prev) {
                    prev.next = curr.next
                } else {
                    this.head = curr.next
                }
                return
            }

            prev = curr
            curr = curr.next
        }
    }

    reverse(): void {
        let prev: ListNode<T> | null = null
        let curr = this.head

        while (curr) {
            const nxt: ListNode<T> | null = curr.next
            curr.next = prev
            prev = curr
            curr = nxt
        }

        this.head = prev
    }

    toString(): string {
        const nodes: string[] = []
        let curr = this.head

        while (curr) {
            nodes.push(curr.toString())
            curr = curr.next
        }

        return [...nodes, 'null'].join(' -> ')
    }
}
