public int GetRightmostSetBit(int num)
{
    return num & -num;
}
