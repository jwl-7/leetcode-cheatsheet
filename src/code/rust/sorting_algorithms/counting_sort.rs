fn counting_sort(arr: &[i32]) -> Vec<i32> {
    let max_num = *arr.iter().max().unwrap();
    let min_num = *arr.iter().min().unwrap();
    let count_range = (max_num - min_num + 1) as usize;
    let mut count = vec![0; count_range];
    let mut output = vec![0; arr.len()];

    for &num in arr {
        count[(num - min_num) as usize] += 1;
    }

    for i in 1..count_range {
        count[i] += count[i - 1];
    }

    for &num in arr.iter().rev() {
        let i = (num - min_num) as usize;
        output[count[i] - 1] = num;
        count[i] -= 1;
    }

    output
}
