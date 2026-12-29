func testKthBit(num, k int) bool {
    return num&(1<<k) != 0
}
