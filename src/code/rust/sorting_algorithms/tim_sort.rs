fn tim_sort(arr: &mut [i32]) {
    let n = arr.len();
    let min_run = 32;

    for start in (0..n).step_by(min_run) {
        let end = (start + min_run - 1).min(n - 1);
        insertion_sort(arr, start, end);
    }

    let mut size = min_run;

    while size < n {
        for left in (0..n).step_by(2 * size) {
            let mid = (left + size).min(n);
            let right = (left + 2 * size).min(n);
            let merged = merge(&arr[left..mid], &arr[mid..right]);
            arr[left..right].copy_from_slice(&merged);
        }

        size *= 2;
    }
}

fn insertion_sort(arr: &mut [i32], left: usize, right: usize) {
    for i in left + 1..=right {
        let key = arr[i];
        let mut j = i;

        while j > left && key < arr[j - 1] {
            arr[j] = arr[j - 1];
            j -= 1;
        }

        arr[j] = key;
    }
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
