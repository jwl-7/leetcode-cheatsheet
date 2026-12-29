fn bucket_sort(arr: &[i32]) -> Vec<i32> {
    let num_buckets = 10;
    let min_num = *arr.iter().min().unwrap();
    let max_num = *arr.iter().max().unwrap();
    let bucket_size = ((max_num - min_num) as f64 / num_buckets as f64).max(1.0);
    let mut buckets = vec![vec![]; num_buckets];

    for &num in arr {
        let index = ((num - min_num) as f64 / bucket_size) as usize;
        buckets[index.min(num_buckets - 1)].push(num);
    }

    for bucket in &mut buckets {
        bucket.sort();
    }

    buckets.concat()
}
