fn count_set_bits(mut num: i32) -> i32 {
    let mut count = 0;

    while num != 0 {
        num &= num - 1;
        count += 1;
    }

    count
}
