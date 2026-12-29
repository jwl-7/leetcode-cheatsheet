fn cube_sort(arr: &mut [i32], processors: usize) {
    let n = arr.len();
    let subarray_size = n.div_ceil(processors);
    let mut subarrays: Vec<Vec<i32>> = vec![];

    for i in 0..processors {
        let start = (i * subarray_size).min(n);
        let end = (start + subarray_size).min(n);
        let mut subarray = arr[start..end].to_vec();
        subarray.sort();
        subarrays.push(subarray);
    }

    for step in 0..processors {
        for i in (step % 2..processors - 1).step_by(2) {
            let mut merged = [&subarrays[i][..], &subarrays[i + 1][..]].concat();
            merged.sort();
            subarrays[i + 1] = merged.split_off(subarray_size.min(merged.len()));
            subarrays[i] = merged;
        }
    }

    arr.copy_from_slice(&subarrays.concat());
}
