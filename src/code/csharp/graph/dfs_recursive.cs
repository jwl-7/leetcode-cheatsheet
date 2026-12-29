private readonly HashSet<int> seen = new();

public int Fn(int[][] graph)
{
    seen.Add(START_NODE);
    return Dfs(START_NODE, graph);
}

public int Dfs(int node, int[][] graph)
{
    int ans = 0;
    // TODO: logic
    foreach (int neighbor in graph[node])
    {
        if (seen.Add(neighbor))
        {
            ans += Dfs(neighbor, graph);
        }
    }

    return ans;
}
