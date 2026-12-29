fn kadane(arr: &[i32]) -> i32 {
    let mut curr_sub = arr[0];
    let mut max_sub = arr[0];

    for &num in &arr[1..] {
        curr_sub = num.max(curr_sub + num);
        max_sub = max_sub.max(curr_sub);
    }

    max_sub
}
