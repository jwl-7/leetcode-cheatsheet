fn quick_sort(arr: &[i32]) -> Vec<i32> {
    let n = arr.len();

    if n <= 1 {
        return arr.to_vec();
    }

    let pivot = arr[n / 2];
    let left: Vec<i32> = arr.iter().copied().filter(|&x| x < pivot).collect();
    let middle: Vec<i32> = arr.iter().copied().filter(|&x| x == pivot).collect();
    let right: Vec<i32> = arr.iter().copied().filter(|&x| x > pivot).collect();

    [quick_sort(&left), middle, quick_sort(&right)].concat()
}
