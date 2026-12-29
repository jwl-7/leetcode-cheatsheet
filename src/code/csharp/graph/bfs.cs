public int Fn(int[][] graph)
{
    Queue<int> que = new();
    HashSet<int> seen = new();
    que.Enqueue(START_NODE);
    seen.Add(START_NODE);
    int ans = 0;

    while (que.Count > 0)
    {
        int node = que.Dequeue();
        // TODO: logic
        foreach (int neighbor in graph[node])
        {
            if (seen.Add(neighbor))
            {
                que.Enqueue(neighbor);
            }
        }
    }

    return ans;
}
