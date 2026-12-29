func countSetBits(num int) int {
    count := 0

    for num != 0 {
        num &= num - 1
        count++
    }

    return count
}
