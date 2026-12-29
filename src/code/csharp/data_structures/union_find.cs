public class UnionFind
{
    private readonly int[] root;

    public UnionFind(int n)
    {
        root = Enumerable.Range(0, n).ToArray();
    }

    public int Find(int a)
    {
        return a == root[a] ? a : Find(root[a]);
    }

    public void Union(int a, int b)
    {
        root[Find(a)] = Find(b);
    }

    public bool Connected(int a, int b)
    {
        return Find(a) == Find(b);
    }

    public override string ToString()
    {
        var components = Enumerable.Range(0, root.Length)
            .GroupBy(Find)
            .Select(component => string.Join(" - ", component.Select(node => $"({node})")));

        return string.Join("\n", components);
    }
}
