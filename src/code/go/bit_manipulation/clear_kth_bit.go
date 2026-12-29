func clearKthBit(num, k int) int {
    return num &^ (1 << k)
}
