public int[] QuickSort(int[] arr)
{
    int n = arr.Length;

    if (n <= 1)
    {
        return arr;
    }

    int pivot = arr[n / 2];
    int[] left = arr.Where(x => x < pivot).ToArray();
    int[] middle = arr.Where(x => x == pivot).ToArray();
    int[] right = arr.Where(x => x > pivot).ToArray();

    return QuickSort(left).Concat(middle).Concat(QuickSort(right)).ToArray();
}
