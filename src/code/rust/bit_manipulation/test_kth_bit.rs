fn test_kth_bit(num: i32, k: i32) -> bool {
    num & (1 << k) != 0
}
