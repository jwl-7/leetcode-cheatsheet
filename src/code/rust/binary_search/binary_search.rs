fn solve(arr: &[i32], target: i32) -> usize {
    let mut left = 0;
    let mut right = arr.len();

    while left < right {
        let mid = left + (right - left) / 2;

        if arr[mid] == target {
            // TODO: logic
            return mid;
        }
        if arr[mid] > target {
            right = mid;
        } else {
            left = mid + 1;
        }
    }

    left
}
