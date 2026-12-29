fn solve(arr: &[i32]) -> i32 {
    let mut ans = 0;
    let mut left = 0;
    let mut right = arr.len() - 1;

    while left < right {
        // TODO: logic with left and right
        if CONDITION {
            left += 1;
        } else {
            right -= 1;
        }
    }

    ans
}
