public int[] Fn(int[] arr, int k)
{
    PriorityQueue<int, int> heap = new();

    foreach (int num in arr)
    {
        // TODO: logic to push onto heap according to problem's criteria
        heap.Enqueue(num, CRITERIA);

        if (heap.Count > k)
        {
            heap.Dequeue();
        }
    }

    int[] ans = new int[heap.Count];

    for (int i = 0; i < ans.Length; i++)
    {
        ans[i] = heap.Dequeue();
    }

    return ans;
}
