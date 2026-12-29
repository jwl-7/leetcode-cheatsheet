use std::collections::HashMap;


fn solve(arr: &[i32], k: i32) -> i32 {
    let mut counts = HashMap::from([(0, 1)]);
    let mut ans = 0;
    let mut curr = 0;

    for num in arr {
        // TODO: logic to change curr
        ans += counts.get(&(curr - k)).unwrap_or(&0);
        *counts.entry(curr).or_insert(0) += 1;
    }

    ans
}
