public int[] Fn(int[] arr)
{
    int[] prefix = new int[arr.Length];
    prefix[0] = arr[0];

    for (int i = 1; i < arr.Length; i++)
    {
        prefix[i] = prefix[i - 1] + arr[i];
    }

    return prefix;
}
