const fn = (head: ListNode | null): number => {
    let slow = head
    let fast = head
    let ans = 0

    while (fast && fast.next) {
        // TODO: logic
        slow = slow!.next
        fast = fast.next.next
    }

    return ans
}
