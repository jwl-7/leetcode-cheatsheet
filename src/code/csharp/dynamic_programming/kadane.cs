public int Kadane(int[] arr)
{
    int currSub = arr[0];
    int maxSub = arr[0];

    for (int i = 1; i < arr.Length; i++)
    {
        currSub = Math.Max(currSub + arr[i], arr[i]);
        maxSub = Math.Max(maxSub, currSub);
    }

    return maxSub;
}
