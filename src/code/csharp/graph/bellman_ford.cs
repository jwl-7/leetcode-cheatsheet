public int[] BellmanFord(int n, (int U, int V, int W)[] edges, int source)
{
    int[] distances = new int[n];
    Array.Fill(distances, int.MaxValue);
    distances[source] = 0;

    for (int i = 0; i < n - 1; i++)
    {
        foreach (var (u, v, w) in edges)
        {
            if (distances[u] != int.MaxValue && distances[u] + w < distances[v])
            {
                distances[v] = distances[u] + w;
            }
        }
    }

    foreach (var (u, v, w) in edges)
    {
        if (distances[u] != int.MaxValue && distances[u] + w < distances[v])
        {
            return Array.Empty<int>();
        }
    }

    return distances;
}
