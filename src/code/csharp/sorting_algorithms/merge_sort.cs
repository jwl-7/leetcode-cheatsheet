public int[] MergeSort(int[] arr)
{
    int n = arr.Length;

    if (n <= 1)
    {
        return arr;
    }

    int mid = n / 2;
    int[] left = MergeSort(arr[..mid]);
    int[] right = MergeSort(arr[mid..]);

    return Merge(left, right);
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
