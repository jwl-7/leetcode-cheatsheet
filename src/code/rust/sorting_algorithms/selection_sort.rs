fn selection_sort(arr: &mut [i32]) {
    let n = arr.len();

    for i in 0..n {
        let mut min_i = i;

        for j in i + 1..n {
            if arr[j] < arr[min_i] {
                min_i = j;
            }
        }

        if min_i != i {
            arr.swap(i, min_i);
        }
    }
}
