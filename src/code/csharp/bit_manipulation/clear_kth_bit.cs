public int ClearKthBit(int num, int k)
{
    return num & ~(1 << k);
}
