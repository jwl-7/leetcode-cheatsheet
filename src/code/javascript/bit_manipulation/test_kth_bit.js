const testKthBit = (num, k) => {
    return (num & (1 << k)) !== 0
}
