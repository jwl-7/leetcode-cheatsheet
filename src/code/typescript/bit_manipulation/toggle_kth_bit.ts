const toggleKthBit = (num: number, k: number): number => {
    return num ^ (1 << k)
}
