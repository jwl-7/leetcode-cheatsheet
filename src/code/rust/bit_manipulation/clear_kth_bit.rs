fn clear_kth_bit(num: i32, k: i32) -> i32 {
    num & !(1 << k)
}
