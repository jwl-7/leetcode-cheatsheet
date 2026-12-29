fn radix_sort(arr: &mut [i32]) {
    let max_val = *arr.iter().max().unwrap();
    let mut exp = 1;

    while max_val / exp > 0 {
        counting_sort(arr, exp);
        exp *= 10;
    }
}

fn counting_sort(arr: &mut [i32], exp: i32) {
    let mut output = vec![0; arr.len()];
    let mut count = [0; 10];

    for num in arr.iter() {
        count[(num / exp % 10) as usize] += 1;
    }

    for i in 1..10 {
        count[i] += count[i - 1];
    }

    for &num in arr.iter().rev() {
        let digit = (num / exp % 10) as usize;
        output[count[digit] - 1] = num;
        count[digit] -= 1;
    }

    arr.copy_from_slice(&output);
}
