use std::cmp::Reverse;
use std::collections::BinaryHeap;


type Edge = (i32, usize, usize);

fn prim_mst(n: usize, edges: &[Edge]) -> Vec<Edge> {
    let mut graph = vec![vec![]; n];

    for &(w, u, v) in edges {
        graph[u].push((w, u, v));
        graph[v].push((w, v, u));
    }

    let mut mst = vec![];
    let mut seen = vec![false; n];
    seen[0] = true;
    let mut heap: BinaryHeap<_> = graph[0].iter().map(|&edge| Reverse(edge)).collect();

    while let Some(Reverse((w, u, v))) = heap.pop() {
        if seen[v] {
            continue;
        }

        seen[v] = true;
        mst.push((w, u, v));

        for &edge in &graph[v] {
            if !seen[edge.2] {
                heap.push(Reverse(edge));
            }
        }
    }

    mst
}
