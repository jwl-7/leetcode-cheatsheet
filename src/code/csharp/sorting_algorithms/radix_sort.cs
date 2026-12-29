public void RadixSort(int[] arr)
{
    int maxVal = arr.Max();

    for (int exp = 1; maxVal / exp > 0; exp *= 10)
    {
        CountingSort(arr, exp);
    }
}

private void CountingSort(int[] arr, int exp)
{
    int n = arr.Length;
    int[] output = new int[n];
    int[] count = new int[10];

    foreach (int num in arr)
    {
        count[num / exp % 10]++;
    }

    for (int i = 1; i < 10; i++)
    {
        count[i] += count[i - 1];
    }

    for (int i = n - 1; i >= 0; i--)
    {
        int digit = arr[i] / exp % 10;
        output[count[digit] - 1] = arr[i];
        count[digit]--;
    }

    output.CopyTo(arr, 0);
}
