public void SelectionSort(int[] arr)
{
    int n = arr.Length;

    for (int i = 0; i < n; i++)
    {
        int minI = i;

        for (int j = i + 1; j < n; j++)
        {
            if (arr[j] < arr[minI])
            {
                minI = j;
            }
        }

        if (minI != i)
        {
            (arr[i], arr[minI]) = (arr[minI], arr[i]);
        }
    }
}
