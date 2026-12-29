const fn = (head: ListNode | null): ListNode | null => {
    let prev: ListNode | null = null
    let curr = head

    while (curr) {
        const nxt: ListNode | null = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    }

    return prev
}
