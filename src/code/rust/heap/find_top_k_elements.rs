use std::cmp::Reverse;
use std::collections::BinaryHeap;


fn solve(arr: &[i32], k: usize) -> Vec<i32> {
    let mut heap = BinaryHeap::new();

    for &num in arr {
        // TODO: logic to push onto heap according to problem's criteria
        heap.push(Reverse((CRITERIA, num)));

        if heap.len() > k {
            heap.pop();
        }
    }

    heap.into_iter().map(|Reverse((_, num))| num).collect()
}
