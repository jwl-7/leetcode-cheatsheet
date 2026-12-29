public List<(int W, int U, int V)> PrimMST(int n, List<(int W, int U, int V)> edges)
{
    var graph = new List<(int W, int U, int V)>[n];

    for (int i = 0; i < n; i++)
    {
        graph[i] = new();
    }

    foreach (var (w, u, v) in edges)
    {
        graph[u].Add((w, u, v));
        graph[v].Add((w, v, u));
    }

    List<(int W, int U, int V)> mst = new();
    HashSet<int> seen = new() { 0 };
    PriorityQueue<(int W, int U, int V), int> heap = new();

    foreach (var edge in graph[0])
    {
        heap.Enqueue(edge, edge.W);
    }

    while (heap.Count > 0)
    {
        var (w, u, v) = heap.Dequeue();

        if (!seen.Add(v))
        {
            continue;
        }

        mst.Add((w, u, v));

        foreach (var edge in graph[v])
        {
            if (!seen.Contains(edge.V))
            {
                heap.Enqueue(edge, edge.W);
            }
        }
    }

    return mst;
}
