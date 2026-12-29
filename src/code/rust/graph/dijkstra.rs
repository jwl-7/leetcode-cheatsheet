use std::cmp::Reverse;
use std::collections::BinaryHeap;


fn dijkstras(graph: &[Vec<(usize, i32)>], source: usize) -> Vec<i32> {
    let mut distances = vec![i32::MAX; graph.len()];
    distances[source] = 0;
    let mut heap = BinaryHeap::from([Reverse((0, source))]);

    while let Some(Reverse((curr_dist, node))) = heap.pop() {
        if curr_dist > distances[node] {
            continue;
        }

        for &(neighbor, weight) in &graph[node] {
            let dist = curr_dist + weight;

            if dist < distances[neighbor] {
                distances[neighbor] = dist;
                heap.push(Reverse((dist, neighbor)));
            }
        }
    }

    distances
}
