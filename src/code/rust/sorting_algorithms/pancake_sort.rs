fn pancake_sort(arr: &mut [i32]) {
    for size in (2..=arr.len()).rev() {
        let max_idx = find_max_index(arr, size);

        if max_idx != size - 1 {
            flip(arr, max_idx);
            flip(arr, size - 1);
        }
    }
}

fn flip(arr: &mut [i32], mut i: usize) {
    let mut left = 0;

    while left < i {
        arr.swap(left, i);
        left += 1;
        i -= 1;
    }
}

fn find_max_index(arr: &[i32], n: usize) -> usize {
    let mut max_idx = 0;

    for i in 0..n {
        if arr[i] > arr[max_idx] {
            max_idx = i;
        }
    }

    max_idx
}
