public List<int> KahnTopologicalSort(Dictionary<int, List<int>> graph)
{
    List<int> result = new();
    Dictionary<int, int> indegree = graph.Keys.ToDictionary(node => node, _ => 0);

    foreach (List<int> neighbors in graph.Values)
    {
        foreach (int neighbor in neighbors)
        {
            indegree[neighbor]++;
        }
    }

    Queue<int> que = new(graph.Keys.Where(node => indegree[node] == 0));

    while (que.Count > 0)
    {
        int node = que.Dequeue();
        result.Add(node);

        foreach (int neighbor in graph[node])
        {
            indegree[neighbor]--;

            if (indegree[neighbor] == 0)
            {
                que.Enqueue(neighbor);
            }
        }
    }

    return result.Count == graph.Count ? result : new List<int>();
}
