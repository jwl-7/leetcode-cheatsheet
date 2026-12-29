public int Fn(int[][] graph)
{
    Stack<int> stack = new();
    HashSet<int> seen = new();
    stack.Push(START_NODE);
    seen.Add(START_NODE);
    int ans = 0;

    while (stack.Count > 0)
    {
        int node = stack.Pop();
        // TODO: logic
        foreach (int neighbor in graph[node])
        {
            if (seen.Add(neighbor))
            {
                stack.Push(neighbor);
            }
        }
    }

    return ans;
}
