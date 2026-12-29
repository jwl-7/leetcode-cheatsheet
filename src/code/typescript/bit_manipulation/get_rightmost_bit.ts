const getRightmostSetBit = (num: number): number => {
    return num & -num
}
