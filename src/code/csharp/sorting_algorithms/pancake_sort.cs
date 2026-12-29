public void PancakeSort(int[] arr)
{
    for (int size = arr.Length; size > 1; size--)
    {
        int maxIdx = FindMaxIndex(arr, size);

        if (maxIdx != size - 1)
        {
            Flip(arr, maxIdx);
            Flip(arr, size - 1);
        }
    }
}

private void Flip(int[] arr, int i)
{
    int left = 0;

    while (left < i)
    {
        (arr[left], arr[i]) = (arr[i], arr[left]);
        left++;
        i--;
    }
}

private int FindMaxIndex(int[] arr, int n)
{
    int maxIdx = 0;

    for (int i = 0; i < n; i++)
    {
        if (arr[i] > arr[maxIdx])
        {
            maxIdx = i;
        }
    }

    return maxIdx;
}
