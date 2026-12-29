type Edge = (i32, usize, usize);

fn kruskal_mst(n: usize, edges: &mut [Edge]) -> Vec<Edge> {
    let mut mst = vec![];
    let mut uf = UnionFind::new(n);
    edges.sort();

    for &mut (w, u, v) in edges {
        if !uf.connected(u, v) {
            uf.union(u, v);
            mst.push((w, u, v));
        }
    }

    mst
}
