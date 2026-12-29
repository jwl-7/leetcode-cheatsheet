public int[] TimSort(int[] arr)
{
    int n = arr.Length;
    int minRun = 32;

    for (int start = 0; start < n; start += minRun)
    {
        int end = Math.Min(start + minRun - 1, n - 1);
        InsertionSort(arr, start, end);
    }

    for (int size = minRun; size < n; size *= 2)
    {
        for (int left = 0; left < n; left += 2 * size)
        {
            int mid = Math.Min(left + size, n);
            int right = Math.Min(left + 2 * size, n);
            Merge(arr[left..mid], arr[mid..right]).CopyTo(arr, left);
        }
    }

    return arr;
}

private void InsertionSort(int[] arr, int left, int right)
{
    for (int i = left + 1; i <= right; i++)
    {
        int key = arr[i];
        int j = i;

        while (j > left && key < arr[j - 1])
        {
            arr[j] = arr[j - 1];
            j--;
        }

        arr[j] = key;
    }
}

private int[] Merge(int[] left, int[] right)
{
    int[] output = new int[left.Length + right.Length];
    int i = 0;
    int j = 0;
    int k = 0;

    while (i < left.Length && j < right.Length)
    {
        output[k++] = left[i] <= right[j] ? left[i++] : right[j++];
    }

    while (i < left.Length)
    {
        output[k++] = left[i++];
    }

    while (j < right.Length)
    {
        output[k++] = right[j++];
    }

    return output;
}
