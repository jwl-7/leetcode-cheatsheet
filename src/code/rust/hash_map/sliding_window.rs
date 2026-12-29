use std::collections::HashSet;


fn solve(arr: &[i32]) -> i32 {
    let mut window: HashSet<i32> = HashSet::new();
    let mut left = 0;
    let mut ans = 0;

    for right in 0..arr.len() {
        // TODO: add arr[right] to window

        while WINDOW_CONDITION_BROKEN {
            // TODO: remove arr[left] from window
            left += 1;
        }

        // TODO: update ans
    }

    ans
}
