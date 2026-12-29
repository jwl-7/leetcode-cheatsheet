fn prefix_sum(arr: &[i32]) -> Vec<i32> {
    let mut prefix = vec![arr[0]];

    for i in 1..arr.len() {
        prefix.push(prefix[i - 1] + arr[i]);
    }

    prefix
}
