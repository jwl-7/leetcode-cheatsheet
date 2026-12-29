public int Fn(int[] arr)
{
    int left = MINIMUM_POSSIBLE_ANSWER;
    int right = MAXIMUM_POSSIBLE_ANSWER;

    while (left <= right)
    {
        int mid = left + (right - left) / 2;

        if (Check(mid))
        {
            right = mid - 1;
        }
        else
        {
            left = mid + 1;
        }
    }

    return left;
}

public bool Check(int x)
{
    return BOOLEAN;
}
