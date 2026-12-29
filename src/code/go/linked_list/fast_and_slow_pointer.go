func fn(head *ListNode) int {
    slow, fast := head, head
    ans := 0

    for fast != nil && fast.Next != nil {
        // TODO: logic
        slow = slow.Next
        fast = fast.Next.Next
    }

    return ans
}
