private readonly Dictionary<STATE_TYPE, int> memo = new();

public int Fn(int[] arr)
{
    return Dp(STATE_FOR_WHOLE_INPUT, arr);
}

public int Dp(STATE_TYPE STATE, int[] arr)
{
    if (BASE_CASE)
    {
        return 0;
    }

    if (memo.TryGetValue(STATE, out int cached))
    {
        return cached;
    }

    int ans = RECURRENCE_RELATION(STATE);
    memo[STATE] = ans;
    return ans;
}
