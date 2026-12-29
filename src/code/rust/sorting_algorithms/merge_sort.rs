fn merge_sort(arr: &[i32]) -> Vec<i32> {
    let n = arr.len();

    if n <= 1 {
        return arr.to_vec();
    }

    let mid = n / 2;
    let left = merge_sort(&arr[..mid]);
    let right = merge_sort(&arr[mid..]);

    merge(&left, &right)
}

fn merge(left: &[i32], right: &[i32]) -> Vec<i32> {
    let mut output = Vec::with_capacity(left.len() + right.len());
    let mut i = 0;
    let mut j = 0;

    while i < left.len() && j < right.len() {
        if left[i] <= right[j] {
            output.push(left[i]);
            i += 1;
        } else {
            output.push(right[j]);
            j += 1;
        }
    }

    output.extend_from_slice(&left[i..]);
    output.extend_from_slice(&right[j..]);
    output
}
