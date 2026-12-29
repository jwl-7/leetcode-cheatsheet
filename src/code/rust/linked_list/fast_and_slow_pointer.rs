fn solve(head: &Option<Box<ListNode>>) -> i32 {
    let mut slow = head;
    let mut fast = head;
    let mut ans = 0;

    while let Some(next) = fast.as_ref().and_then(|node| node.next.as_ref()) {
        // TODO: logic
        slow = &slow.as_ref().unwrap().next;
        fast = &next.next;
    }

    ans
}
