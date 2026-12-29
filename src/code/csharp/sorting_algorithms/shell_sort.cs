public void ShellSort(int[] arr)
{
    int[] gaps = { 701, 301, 132, 57, 23, 10, 4, 1 };

    foreach (int gap in gaps)
    {
        for (int i = gap; i < arr.Length; i++)
        {
            int tmp = arr[i];
            int j = i;

            while (j >= gap && arr[j - gap] > tmp)
            {
                arr[j] = arr[j - gap];
                j -= gap;
            }

            arr[j] = tmp;
        }
    }
}
