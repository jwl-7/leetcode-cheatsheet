fn shell_sort(arr: &mut [i32]) {
    let gaps = [701, 301, 132, 57, 23, 10, 4, 1];

    for gap in gaps {
        for i in gap..arr.len() {
            let tmp = arr[i];
            let mut j = i;

            while j >= gap && arr[j - gap] > tmp {
                arr[j] = arr[j - gap];
                j -= gap;
            }

            arr[j] = tmp;
        }
    }
}
