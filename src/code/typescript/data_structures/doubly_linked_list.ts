class ListNode<T> {
    prev: ListNode<T> | null = null
    next: ListNode<T> | null = null

    constructor(public data: T) {}

    toString(): string {
        return `[${this.data}]`
    }
}

class DoublyLinkedList<T> {
    head: ListNode<T> | null = null

    append(data: T): void {
        const newNode = new ListNode(data)

        if (!this.head) {
            this.head = newNode
            return
        }

        let curr = this.head

        while (curr.next) {
            curr = curr.next
        }

        curr.next = newNode
        newNode.prev = curr
    }

    delete(data: T): void {
        let curr = this.head

        while (curr && curr.data !== data) {
            curr = curr.next
        }

        if (!curr) {
            return
        }

        if (curr.prev) {
            curr.prev.next = curr.next
        } else {
            this.head = curr.next
        }

        if (curr.next) {
            curr.next.prev = curr.prev
        }
    }

    reverse(): void {
        let curr = this.head
        let prev: ListNode<T> | null = null

        while (curr) {
            const nxt: ListNode<T> | null = curr.next
            curr.next = prev
            curr.prev = nxt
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

        return [...nodes, 'null'].join(' <-> ')
    }
}
