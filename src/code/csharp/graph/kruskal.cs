public List<(int W, int U, int V)> KruskalMST(int n, List<(int W, int U, int V)> edges)
{
    List<(int W, int U, int V)> mst = new();
    UnionFind uf = new(n);

    foreach (var (w, u, v) in edges.OrderBy(edge => edge.W))
    {
        if (!uf.Connected(u, v))
        {
            uf.Union(u, v);
            mst.Add((w, u, v));
        }
    }

    return mst;
}
