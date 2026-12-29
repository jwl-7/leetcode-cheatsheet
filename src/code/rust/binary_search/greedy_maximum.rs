fn solve(arr: &[i32]) -> i32 {
    let check = |x: i32| -> bool { BOOLEAN };

    let mut left = MINIMUM_POSSIBLE_ANSWER;
    let mut right = MAXIMUM_POSSIBLE_ANSWER;

    while left <= right {
        let mid = left + (right - left) / 2;

        if check(mid) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    right
}
