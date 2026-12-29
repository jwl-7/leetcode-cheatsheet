public int Fn(int[] arr)
{
    HashSet<int> window = new();
    int left = 0;
    int ans = 0;

    for (int right = 0; right < arr.Length; right++)
    {
        // TODO: add arr[right] to window

        while (WINDOW_CONDITION_BROKEN)
        {
            // TODO: remove arr[left] from window
            left++;
        }

        // TODO: update ans
    }

    return ans;
}
