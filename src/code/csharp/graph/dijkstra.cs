public int[] Dijkstras(List<(int Neighbor, int Weight)>[] graph, int source)
{
    int[] distances = new int[graph.Length];
    Array.Fill(distances, int.MaxValue);
    distances[source] = 0;

    PriorityQueue<int, int> heap = new();
    heap.Enqueue(source, 0);

    while (heap.TryDequeue(out int node, out int currDist))
    {
        if (currDist > distances[node])
        {
            continue;
        }

        foreach (var (neighbor, weight) in graph[node])
        {
            int dist = currDist + weight;

            if (dist < distances[neighbor])
            {
                distances[neighbor] = dist;
                heap.Enqueue(neighbor, dist);
            }
        }
    }

    return distances;
}
