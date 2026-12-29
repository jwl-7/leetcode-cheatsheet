public int[] CountingSort(int[] arr)
{
    int maxNum = arr.Max();
    int minNum = arr.Min();
    int countRange = maxNum - minNum + 1;
    int[] count = new int[countRange];
    int[] output = new int[arr.Length];

    foreach (int num in arr)
    {
        count[num - minNum]++;
    }

    for (int i = 1; i < countRange; i++)
    {
        count[i] += count[i - 1];
    }

    for (int i = arr.Length - 1; i >= 0; i--)
    {
        int num = arr[i];
        output[count[num - minNum] - 1] = num;
        count[num - minNum]--;
    }

    return output;
}
