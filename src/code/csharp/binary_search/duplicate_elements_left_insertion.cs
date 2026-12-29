public int Fn(int[] arr, int target)
{
    int left = 0;
    int right = arr.Length;

    while (left < right)
    {
        int mid = left + (right - left) / 2;

        if (arr[mid] >= target)
        {
            right = mid;
        }
        else
        {
            left = mid + 1;
        }
    }

    return left;
}
