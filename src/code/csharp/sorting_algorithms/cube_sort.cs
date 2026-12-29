public void CubeSort(int[] arr, int processors)
{
    int n = arr.Length;
    int subarraySize = (n + processors - 1) / processors;
    int[][] subarrays = new int[processors][];

    for (int i = 0; i < processors; i++)
    {
        subarrays[i] = arr.Skip(i * subarraySize).Take(subarraySize).ToArray();
        Array.Sort(subarrays[i]);
    }

    for (int step = 0; step < processors; step++)
    {
        for (int i = step % 2; i < processors - 1; i += 2)
        {
            int[] merged = subarrays[i].Concat(subarrays[i + 1]).ToArray();
            Array.Sort(merged);
            subarrays[i] = merged.Take(subarraySize).ToArray();
            subarrays[i + 1] = merged.Skip(subarraySize).ToArray();
        }
    }

    subarrays.SelectMany(subarray => subarray).ToArray().CopyTo(arr, 0);
}
