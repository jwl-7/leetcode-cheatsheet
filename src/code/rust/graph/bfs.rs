use std::collections::{HashSet, VecDeque};


fn bfs(graph: &[Vec<usize>]) -> i32 {
    let mut que = VecDeque::from([START_NODE]);
    let mut seen = HashSet::from([START_NODE]);
    let mut ans = 0;

    while let Some(node) = que.pop_front() {
        // TODO: logic
        for &neighbor in &graph[node] {
            if seen.insert(neighbor) {
                que.push_back(neighbor);
            }
        }
    }

    ans
}
