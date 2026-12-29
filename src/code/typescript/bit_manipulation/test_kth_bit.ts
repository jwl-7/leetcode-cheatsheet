const testKthBit = (num: number, k: number): boolean => {
    return (num & (1 << k)) !== 0
}
