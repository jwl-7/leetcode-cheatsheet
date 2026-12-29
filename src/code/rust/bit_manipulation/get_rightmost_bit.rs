fn get_rightmost_set_bit(num: i32) -> i32 {
    num & -num
}
