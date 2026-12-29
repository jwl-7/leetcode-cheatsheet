use std::collections::{HashMap, VecDeque};


fn kahn_topological_sort(graph: &HashMap<i32, Vec<i32>>) -> Vec<i32> {
    let mut result = vec![];
    let mut que = VecDeque::new();
    let mut indegree: HashMap<i32, i32> = graph.keys().map(|&node| (node, 0)).collect();

    for &neighbor in graph.values().flatten() {
        *indegree.entry(neighbor).or_insert(0) += 1;
    }

    for (&node, &count) in &indegree {
        if count == 0 {
            que.push_back(node);
        }
    }

    while let Some(node) = que.pop_front() {
        result.push(node);

        for neighbor in &graph[&node] {
            let count = indegree.get_mut(neighbor).unwrap();
            *count -= 1;

            if *count == 0 {
                que.push_back(*neighbor);
            }
        }
    }

    if result.len() == graph.len() { result } else { vec![] }
}
