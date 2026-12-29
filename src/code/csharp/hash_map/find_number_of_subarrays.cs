public int Fn(int[] arr, int k)
{
    Dictionary<int, int> counts = new() { [0] = 1 };
    int ans = 0;
    int curr = 0;

    foreach (int num in arr)
    {
        // TODO: logic to change curr
        ans += counts.GetValueOrDefault(curr - k);
        counts[curr] = counts.GetValueOrDefault(curr) + 1;
    }

    return ans;
}
