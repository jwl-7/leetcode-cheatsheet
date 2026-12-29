fn swap_variables(mut num1: i32, mut num2: i32) -> (i32, i32) {
    num1 ^= num2;
    num2 ^= num1;
    num1 ^= num2;
    (num1, num2)
}
