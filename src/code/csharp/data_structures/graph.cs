public class Graph
{
    private readonly Dictionary<string, List<string>> graph = new();

    public void AddVertex(string vertex)
    {
        graph.TryAdd(vertex, new List<string>());
    }

    public void AddEdge(string a, string b)
    {
        AddVertex(a);
        AddVertex(b);
        graph[a].Add(b);
        graph[b].Add(a);
    }

    public List<string> GetNeighbors(string vertex)
    {
        return graph.GetValueOrDefault(vertex, new List<string>());
    }

    public override string ToString()
    {
        string output = "";

        foreach (var (vertex, neighbors) in graph)
        {
            output += $"{vertex} - {string.Join(" - ", neighbors)}\n";
        }

        return output;
    }
}
