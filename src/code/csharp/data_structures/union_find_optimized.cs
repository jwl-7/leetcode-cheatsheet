public class UnionFind
{
    private readonly int[] root;
    private readonly int[] rank;

    public UnionFind(int n)
    {
        root = Enumerable.Range(0, n).ToArray();
        rank = new int[n];
        Array.Fill(rank, 1);
    }

    public int Find(int a)
    {
        return a == root[a] ? a : Find(root[a]);
    }

    public void Union(int a, int b)
    {
        int rootA = Find(a);
        int rootB = Find(b);

        if (rootA != rootB)
        {
            if (rank[rootA] < rank[rootB])
            {
                root[rootA] = rootB;
            }
            else if (rank[rootA] > rank[rootB])
            {
                root[rootB] = rootA;
            }
            else
            {
                root[rootB] = rootA;
                rank[rootA]++;
            }
        }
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
