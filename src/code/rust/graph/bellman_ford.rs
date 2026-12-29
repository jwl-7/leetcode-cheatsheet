fn bellman_ford(n: usize, edges: &[(usize, usize, i32)], source: usize) -> Vec<i32> {
    let mut distances = vec![i32::MAX; n];
    distances[source] = 0;

    for _ in 0..n - 1 {
        for &(u, v, w) in edges {
            if distances[u] != i32::MAX && distances[u] + w < distances[v] {
                distances[v] = distances[u] + w;
            }
        }
    }

    for &(u, v, w) in edges {
        if distances[u] != i32::MAX && distances[u] + w < distances[v] {
            return vec![];
        }
    }

    distances
}
